import { QuartzPageTypePlugin } from '@quartz-community/types';
export { PageGenerator, PageMatcher, QuartzComponent, QuartzComponentConstructor, QuartzComponentProps, QuartzPageTypePlugin, QuartzPageTypePluginInstance, VirtualPage } from '@quartz-community/types';
export { AuthorContent } from './components/index.js';

interface AuthorPageOptions {
    /** Show "Author: " prefix before the name in generated page titles. Default: false */
    prefixAuthors?: boolean;
}
declare const AuthorPage: QuartzPageTypePlugin<AuthorPageOptions>;

export { AuthorPage, type AuthorPageOptions };
