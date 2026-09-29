import {
	App,
	Modal,
	Notice,
	setIcon,
} from 'obsidian';

import { SentilisPluginInterface } from '../plugin';

import { PrimeItem } from './types';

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

export class PrimeDetailModal extends Modal {
	plugin: SentilisPluginInterface;

	plan: PrimeItem;

	constructor(
		app: App,
		plugin: SentilisPluginInterface,
		plan: PrimeItem
	) {
		super(app);

		this.plugin = plugin;

		this.plan = plan;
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
			id?: string | null;
		}
	) {
		const { url, id } = opts;

		if (!url && !id) {
			return;
		}

		const footer = parent.createDiv({
			cls: 'sentilis-modal-footer',
		});

		if (id) {
			const copyIdBtn = footer.createEl(
				'button',
				{
					cls: 'sentilis-action-pill',
					attr: {
						type: 'button',
						'aria-label':
							this.plugin.t('common.copyId'),
						title: this.plugin.t('common.copyId'),
					},
				}
			);

			const copyIdIcon =
				copyIdBtn.createSpan();

			setIcon(copyIdIcon, 'hash');

			copyIdBtn.createSpan({
				text: this.plugin.t('common.copyId'),
			});

			copyIdBtn.addEventListener(
				'click',
				(e) => {
					e.stopPropagation();
					e.preventDefault();

					void this.copyToClipboard(
						id,
						this.plugin.t('common.idCopied')
					);
				}
			);
		}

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

		const plan = this.plan;

		const header = contentEl.createDiv({
			cls: 'sentilis-premium-header',
		});

		header.createEl('h1', {
			text: plan.name,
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
			statusIconName(plan.status),
			this.plugin.t('primeModal.status'),
			plan.status || '-'
		);

		createMetaItem(
			'globe',
			this.plugin.t(
				'primeModal.visibility'
			),
			plan.visibility || '-'
		);

		createMetaItem(
			'badge-dollar-sign',
			this.plugin.t(
				'primeModal.price'
			),
			`${plan.price} ${formatCurrency(plan.currency)}`.trim()
		);

		createMetaItem(
			'repeat',
			this.plugin.t(
				'primeModal.interval'
			),
			plan.interval
		);

		createMetaItem(
			'users',
			this.plugin.t(
				'primeModal.subscribers'
			),
			String(plan.subscribers ?? 0)
		);

		if (plan.category) {
			createMetaItem(
				'folder',
				this.plugin.t(
					'primeModal.category'
				),
				plan.category
			);
		}

		// Un plan publicado que el proveedor no aceptó se ve igual en la lista,
		// pero nadie puede suscribirse: decirlo aquí evita la pregunta.
		if (plan.billingError) {
			createMetaItem(
				'alert-triangle',
				this.plugin.t(
					'primeModal.notSelling'
				),
				plan.billingError
			);
		}

		this.renderFooter(contentEl, {
			url: plan.url,
			id: plan.id,
		});
	}

	onClose() {
		this.contentEl.empty();
	}
}
