import { type App, onMounted } from "vue";
import { injectSpritesheet } from "@fkui/icon-lib-default/dist/f/injectSpritesheet";
import { ValidationPlugin } from "@fkui/vue";

const themeUrl = import.meta.resolve("@fkui/theme-default/theme-light");
const designUrl = import.meta.resolve("@fkui/design");

export function setup(app: App | undefined): void {
    if (!app) {
        return;
    }

    app.use(ValidationPlugin);

    onMounted(() => {
        const themeDefaultLink = document.createElement("link");
        themeDefaultLink.rel = "stylesheet";
        themeDefaultLink.href = themeUrl;
        document.head.append(themeDefaultLink);

        const designLink = document.createElement("link");
        designLink.rel = "stylesheet";
        designLink.href = designUrl;
        document.head.append(designLink);

        injectSpritesheet();
    });
}
