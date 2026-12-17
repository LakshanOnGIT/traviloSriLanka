// Every language's messages. Imported only where they are needed: server code (all of them,
// to render each language's pages) and the layout, which hands one language to the browser.
import type { Locale } from './config';
import type { Messages } from './translate';
import de from './messages/de.json';
import ru from './messages/ru.json';
import fr from './messages/fr.json';
import pl from './messages/pl.json';

export const MESSAGES: Record<Locale, Messages> = { en: {}, de, ru, fr, pl };
