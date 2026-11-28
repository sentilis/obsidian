import {
	App,
	Modal,
	Notice,
	setIcon,
} from 'obsidian';

import { SentilisPluginInterface } from '../plugin';

import { ProductItem } from './types';

import {
	statusIconName,
} from '../ui/status-icon';

function formatCurrency(
	value: unknown
): string {
	if (value == null) {
		return '';
	}

	if (typeof value === 'string') {
		return value;
	}

	if (typeof value === 'number') {
		return String(value);
	}

	if (typeof value === 'object') {
		const obj = value as Record<string, unknown>;

		const code = obj.code ?? obj.symbol ?? obj.name;

		return typeof code === 'string' ? code : '';
	}

	return '';
}

function optionalText(
	value: unknown
): string | null {
	if (typeof value !== 'string') {
		return null;
	}

	const text = value.trim();

	return text === '' ? null : text;
}

export class ProductDetailModal extends Modal {
	plugin: SentilisPluginInterface;

	product: ProductItem;

	constructor(
		app: App,
		plugin: SentilisPluginInterface,
		product: ProductItem
	) {
		super(app);

		this.plugin = plugin;

		this.product = product;
	}

	private async copyToClipboard(
		value: string,
		notice: string
	) {
		try {
			await navigator.clipboard.writeText(
				value
			);

			new Notice(notice);
		} catch {
			new Notice(value);
		}
	}

	private renderFooter(
		parent: HTMLElement,
		opts: {
			url?: string | null;
		}
	) {
		const { url } = opts;

		if (!url) {
			return;
		}

		const footer = parent.createDiv({
			cls: 'sentilis-modal-footer',
		});

		if (url) {
			const copyLinkBtn = footer.createEl(
				'button',
				{
					cls: 'sentilis-action-pill',
					attr: {
						type: 'button',
						'aria-label':
							this.plugin.t('common.copyLink'),
						title: this.plugin.t('common.copyLink'),
					},
				}
			);

			const copyLinkIcon =
				copyLinkBtn.createSpan();

			setIcon(copyLinkIcon, 'copy');

			copyLinkBtn.createSpan({
				text: this.plugin.t('common.copyLink'),
			});

			copyLinkBtn.addEventListener(
				'click',
				(e) => {
					e.stopPropagation();
					e.preventDefault();

					void this.copyToClipboard(
						url,
						this.plugin.t('common.linkCopied')
					);
				}
			);

			const openBtn = footer.createEl('a', {
				href: url,
				cls: 'sentilis-action-pill is-primary',
				attr: {
					target: '_blank',
					rel: 'noopener',
					'aria-label':
						this.plugin.t('common.openLink'),
					title: this.plugin.t('common.openLink'),
				},
			});

			const openIcon = openBtn.createSpan();

			setIcon(openIcon, 'external-link');

			openBtn.createSpan({
				text: this.plugin.t('common.openLink'),
			});
		}
	}

	async onOpen() {
		const { contentEl } = this;

		contentEl.empty();

		contentEl.addClass(
			'sentilis-premium-modal'
		);

		this.modalEl.addClass(
			'sentilis-large-modal'
		);

		const product = this.product;

		const header = contentEl.createDiv({
			cls: 'sentilis-premium-header',
		});

		header.createEl('h1', {
			text: product.name,
			cls: 'sentilis-premium-title',
		});

		const meta = contentEl.createDiv({
			cls: 'sentilis-premium-meta',
		});

		const createMetaItem = (
			icon: string,
			label: string,
			value: string
		) => {
			const itemEl = meta.createDiv({
				cls: 'sentilis-meta-item',
			});

			const top = itemEl.createDiv({
				cls: 'sentilis-meta-top',
			});

			const iconEl = top.createSpan();

			setIcon(iconEl, icon);

			top.createSpan({ text: label });

			itemEl.createEl('strong', {
				text: value,
			});
		};

		createMetaItem(
			statusIconName(product.status),
			this.plugin.t('productModal.status'),
			product.status || '-'
		);

		createMetaItem(
			'store',
			this.plugin.t(
				'productModal.sellInMarket'
			),
			this.plugin.t(
				product.sellInMarket ? 'common.yes' : 'common.no'
			)
		);

		createMetaItem(
			'badge-dollar-sign',
			this.plugin.t(
				'productModal.price'
			),
			`${product.price} ${formatCurrency(product.currency)}`.trim()
		);

		createMetaItem(
			'package',
			this.plugin.t(
				'productModal.kind'
			),
			product.kind
		);

		// Only physical goods carry these. The SDK's
		// list type doesn't declare them yet, so they
		// are read defensively and shown when present.
		if (product.kind === 'product') {
			const physical = product as {
				sku?: unknown;
				barcode?: unknown;
			};

			const sku = optionalText(
				physical.sku
			);

			if (sku) {
				createMetaItem(
					'tag',
					this.plugin.t(
						'productModal.sku'
					),
					sku
				);
			}

			const barcode = optionalText(
				physical.barcode
			);

			if (barcode) {
				createMetaItem(
					'barcode',
					this.plugin.t(
						'productModal.barcode'
					),
					barcode
				);
			}
		}

		if (product.category) {
			createMetaItem(
				'folder',
				this.plugin.t(
					'productModal.category'
				),
				product.category
			);
		}

		this.renderFooter(contentEl, {
			url: product.url,
		});
	}

	onClose() {
		this.contentEl.empty();
	}
}
