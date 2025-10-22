import { Vue } from "../lib/libs";
import { Mode } from "../modes";

type PlaceholderModeId = 'terrain' | 'character' | 'item' | 'scene';

type PlaceholderConfig = {
        id: PlaceholderModeId
        icon: string
        descriptionKey: string
        condition: () => boolean
};

interface PlaceholderData {
        titleKey: string
        descriptionKey: string
        hintKey?: string
}

const sharedHintKey = 'mode.lowpoly.placeholder.cta';

function createPlaceholderComponent(titleKey: string, descriptionKey: string, hintKey?: string) {
        return Vue.extend({
                data(): PlaceholderData {
                        return {
                                titleKey,
                                descriptionKey,
                                hintKey,
                        };
                },
                computed: {
                        title(): string {
                                return tl((this as unknown as PlaceholderData).titleKey);
                        },
                        description(): string {
                                return tl((this as unknown as PlaceholderData).descriptionKey);
                        },
                        hint(): string | null {
                                const key = (this as unknown as PlaceholderData).hintKey;
                                return key ? tl(key) : null;
                        },
                },
                template: `
                        <section class="mode_placeholder">
                                <div class="mode_placeholder__content">
                                        <h1>{{ title }}</h1>
                                        <p>{{ description }}</p>
                                        <p v-if="hint" class="mode_placeholder__hint">{{ hint }}</p>
                                </div>
                        </section>
                `,
        });
}

const placeholderModes: PlaceholderConfig[] = [
        {
                id: 'terrain',
                icon: 'terrain',
                descriptionKey: 'mode.terrain.placeholder',
                condition: () => !!Format && !!Format.terrain_mode,
        },
        {
                id: 'character',
                icon: 'diversity_3',
                descriptionKey: 'mode.character.placeholder',
                condition: () => !!Format && !!Format.character_mode,
        },
        {
                id: 'item',
                icon: 'category',
                descriptionKey: 'mode.item.placeholder',
                condition: () => !!Format && !!Format.item_mode,
        },
        {
                id: 'scene',
                icon: 'video_camera_front',
                descriptionKey: 'mode.scene.placeholder',
                condition: () => !!Format && !!Format.scene_mode,
        },
];

BARS.defineActions(function() {
        placeholderModes.forEach((definition) => {
                new Mode(definition.id, {
                        icon: definition.icon,
                        selectElements: false,
                        hide_toolbars: true,
                        hide_sidebars: true,
                        default_tool: 'move_tool',
                        category: 'navigate',
                        condition: definition.condition,
                        component: createPlaceholderComponent(`mode.${definition.id}`, definition.descriptionKey, sharedHintKey),
                });
        });
});
