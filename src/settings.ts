import {App, PluginSettingTab, Setting} from "obsidian";
import NoteAggregator from "./main";

export interface NoteAggregatorSettings {
	mySetting: string;
}

export const DEFAULT_SETTINGS: NoteAggregatorSettings = {
	mySetting: 'default'
}

export class SampleSettingTab extends PluginSettingTab {
	plugin: NoteAggregator;

	constructor(app: App, plugin: NoteAggregator) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const {containerEl} = this;

		containerEl.empty();

		new Setting(containerEl)
			.setName('Settings #1')
			.setDesc('It\'s a secret')
			.addText(text => text
				.setPlaceholder('Enter your secret')
				.setValue(this.plugin.settings.mySetting)
				.onChange(async (value) => {
					this.plugin.settings.mySetting = value;
					await this.plugin.saveSettings();
				}));
	}
}
