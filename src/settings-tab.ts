import {
	App,
	Menu,
	PluginSettingTab,
	Setting,
	setIcon,
	type SettingDefinitionItem,
} from 'obsidian';

import { SentilisPluginInterface } from './plugin';
import { SentilisProfile } from './auth/types';
import { AddProfileModal } from './auth/add-modal';
import { ConfirmModal } from './ui/confirm-modal';
import { SENTILIS_VIEW_TYPE } from './events';

export class SentilisSettingTab extends PluginSettingTab {
	plugin: SentilisPluginInterface;

	constructor(
		app: App,
		plugin: SentilisPluginInterface
	) {
		super(app, plugin);

		this.plugin = plugin;
	}

	private static readonly LOGIN_URL =
		'https://sentilis.me/login?utm_source=obsidian&utm_medium=plugin&utm_campaign=settings&utm_content=login&next=/studio/settings/integrations/developer';

	private static readonly SIGNUP_URL =
		'https://sentilis.me/signup?utm_source=obsidian&utm_medium=plugin&utm_campaign=settings&utm_content=signup&next=/studio/settings/integrations/developer';

	getSettingDefinitions(): SettingDefinitionItem[] {
		const profiles =
			this.plugin.settings.profiles;

		return [
			{
				type: 'group',
				heading: this.plugin.t(
					'settings.account'
				),
				items: [
					{
						name: this.plugin.t(
							'settings.yourAccount'
						),
						desc: this.plugin.t(
							'settings.accountDesc'
						),
						render: (setting) => {
							this.renderAccountLinks(
								setting
							);
						},
					},
				],
			},
			{
				type: 'group',
				cls: 'sentilis-profiles',
				items: [
					{
						name: this.plugin.t(
							'settings.profiles'
						),
						desc: this.plugin.t(
							'settings.profilesDesc'
						),
						render: (setting) => {
							this.renderProfilesHeader(
								setting
							);
						},
					},
					...profiles.map(
						(profile) => ({
							name: profile.username,
							render: (
								setting: Setting
							) => {
								this.renderProfileRow(
									setting,
									profile
								);
							},
						})
					),
					{
						name: this.plugin.t(
							'settings.noProfiles'
						),
						searchable: false,
						visible: () =>
							this.plugin.settings
								.profiles.length ===
							0,
						render: (setting) => {
							setting.settingEl.addClass(
								'sentilis-profiles-empty'
							);
						},
					},
				],
			},
		];
	}

	private renderAccountLinks(
		setting: Setting
	): void {
		setting
			.addButton((button) => {
				button
					.setButtonText(
						this.plugin.t(
							'settings.logIn'
						)
					)
					.setTooltip(
						SentilisSettingTab.LOGIN_URL
					)
					.onClick(() => {
						window.open(
							SentilisSettingTab.LOGIN_URL,
							'_blank'
						);
					});
			})
			.addButton((button) => {
				button
					.setButtonText(
						this.plugin.t(
							'settings.signUp'
						)
					)
					.setTooltip(
						SentilisSettingTab.SIGNUP_URL
					)
					.onClick(() => {
						window.open(
							SentilisSettingTab.SIGNUP_URL,
							'_blank'
						);
					});
			});
	}

	private renderProfilesHeader(
		setting: Setting
	): void {
		setting.settingEl.addClass(
			'sentilis-profiles-header'
		);

		setting.addButton((button) => {
			button
				.setCta()
				.setButtonText(
					this.plugin.t(
						'addProfile.addNewToken'
					)
				)
				.onClick(() => {
					this.openAddProfile();
				});

			// setButtonText replaces the button's
			// contents, so the icon goes in after.
			const iconEl =
				button.buttonEl.createSpan({
					cls: 'sentilis-button-icon',
				});

			setIcon(iconEl, 'plus');

			button.buttonEl.prepend(iconEl);
		});
	}

	private renderProfileRow(
		setting: Setting,
		profile: SentilisProfile
	): void {
		const isDefault =
			profile.id ===
			this.plugin.settings
				.defaultProfileId;

		setting.settingEl.addClass(
			'sentilis-profile-setting'
		);

		setting.settingEl.toggleClass(
			'is-default',
			isDefault
		);

		const nameEl = setting.nameEl;

		nameEl.empty();

		// Behaves as a radio: picking a row
		// makes it the default profile.
		const radioEl = nameEl.createEl(
			'button',
			{
				cls: 'sentilis-profile-radio clickable-icon',
				attr: {
					role: 'radio',
					'aria-checked': String(
						isDefault
					),
					'aria-label':
						this.plugin.t(
							'settings.setAsDefault'
						),
				},
			}
		);

		setIcon(
			radioEl,
			isDefault
				? 'circle-dot'
				: 'circle'
		);

		radioEl.addEventListener(
			'click',
			() => {
				void this.setDefaultProfile(
					profile
				);
			}
		);

		nameEl.createSpan({
			text: profile.username,
			cls: 'sentilis-profile-username',
		});

		if (isDefault) {
			nameEl.createSpan({
				text: this.plugin.t(
					'settings.defaultBadge'
				),
				cls: 'sentilis-profile-badge',
			});
		}

		setting.descEl.remove();

		setting.addExtraButton((button) => {
			button
				.setIcon('more-vertical')
				.setTooltip(
					this.plugin.t(
						'settings.profileActions'
					)
				)
				.onClick(() => {
					this.openProfileMenu(
						button.extraSettingsEl,
						profile,
						isDefault
					);
				});
		});
	}

	private openProfileMenu(
		anchorEl: HTMLElement,
		profile: SentilisProfile,
		isDefault: boolean
	): void {
		const menu = new Menu();

		menu.addItem((item) => {
			item
				.setTitle(
					this.plugin.t(
						'settings.setAsDefault'
					)
				)
				.setChecked(isDefault)
				.onClick(() => {
					void this.setDefaultProfile(
						profile
					);
				});
		});

		// Token preview, so profiles sharing a
		// username can still be told apart.
		menu.addItem((item) => {
			item
				.setTitle(
					`${profile.token.slice(
						0,
						8
					)}…`
				)
				.setIsLabel(true);
		});

		menu.addSeparator();

		menu.addItem((item) => {
			item
				.setTitle(
					this.plugin.t(
						'settings.removeProfile'
					)
				)
				.setIcon('trash-2')
				.setWarning(true)
				.onClick(() => {
					this.confirmRemoveProfile(
						profile
					);
				});
		});

		const rect =
			anchorEl.getBoundingClientRect();

		menu.showAtPosition(
			{
				x: rect.right,
				y: rect.bottom,
				left: true,
			},
			anchorEl.doc
		);
	}

	private async setDefaultProfile(
		profile: SentilisProfile
	): Promise<void> {
		if (
			this.plugin.settings
				.defaultProfileId ===
			profile.id
		) {
			return;
		}

		this.plugin.settings.defaultProfileId =
			profile.id;

		await this.plugin.saveSettings();

		this.update();

		this.refreshViews();
	}

	private openAddProfile(): void {
		new AddProfileModal(
			this.app,
			this.plugin,
			() => {
				this.update();
			}
		).open();
	}

	private confirmRemoveProfile(
		profile: SentilisProfile
	): void {
		new ConfirmModal(this.app, {
			title: this.plugin.t(
				'common.confirmDeleteTitle'
			),
			message: `${this.plugin.t(
				'settings.removeProfile'
			)}: ${profile.username}`,
			confirmLabel: this.plugin.t(
				'rowElement.delete'
			),
			cancelLabel: this.plugin.t(
				'common.cancel'
			),
			danger: true,
			onConfirm: async () => {
				this.plugin.settings.profiles =
					this.plugin.settings.profiles.filter(
						(item) =>
							item.id !== profile.id
					);

				if (
					this.plugin.settings
						.defaultProfileId ===
					profile.id
				) {
					this.plugin.settings.defaultProfileId =
						null;
				}

				await this.plugin.saveSettings();

				this.update();

				this.refreshViews();
			},
		}).open();
	}

	private refreshViews(): void {
		this.app.workspace
			.getLeavesOfType(
				SENTILIS_VIEW_TYPE
			)
			.forEach((leaf) => {
				const view = leaf.view as {
					render?: () => void;
				};

				if (
					typeof view.render ===
					'function'
				) {
					view.render();
				}
			});
	}
}
