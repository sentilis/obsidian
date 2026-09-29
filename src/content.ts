import { RestClient } from '@sentilis/sdk';

import { PressItem } from './press/types';
import { ProductItem } from './market/types';
import { PrimeItem } from './prime/types';
import { BioItem } from './bio/types';
import { GalleryItem } from './gallery/types';
import { SentilisPluginInterface } from './plugin';

export class ContentService {
	plugin: SentilisPluginInterface;

	constructor(plugin: SentilisPluginInterface) {
		this.plugin = plugin;
	}

	async getRecentPress(): Promise<PressItem[]> {
		const profile = this.plugin.getCurrentProfile();
		if (!profile) return [];

		try {
			const res = await new RestClient(profile.token).listPress({
				visibility: ['public', 'private', 'prime'],
			});
			return res.data;
		} catch (error) {
			console.error(error);
			return [];
		}
	}

	async getRecentProducts(): Promise<ProductItem[]> {
		const profile = this.plugin.getCurrentProfile();
		if (!profile) return [];

		try {
			const res = await new RestClient(profile.token).listProduct();
			return res.data;
		} catch (error) {
			console.error(error);
			return [];
		}
	}

	async getRecentPrime(): Promise<PrimeItem[]> {
		const profile = this.plugin.getCurrentProfile();
		if (!profile) return [];

		try {
			// Sin filtro de visibilidad: un plan es `public` o `private`, y el
			// dueño ve los dos.
			const res = await new RestClient(profile.token).listPrime();
			return res.data;
		} catch (error) {
			console.error(error);
			return [];
		}
	}

	async getRecentGalleries(): Promise<GalleryItem[]> {
		const profile = this.plugin.getCurrentProfile();
		if (!profile) return [];

		try {
			const res = await new RestClient(profile.token).listGallery({
				visibility: ['public', 'private', 'prime'],
			});
			return res.data;
		} catch (error) {
			console.error(error);
			return [];
		}
	}

	async getRecentBios(): Promise<BioItem[]> {
		const profile = this.plugin.getCurrentProfile();
		if (!profile) return [];

		try {
			const res = await new RestClient(profile.token).listBio({
				visibility: ['public', 'private', 'prime'],
			});
			return res.data;
		} catch (error) {
			console.error(error);
			return [];
		}
	}
}
