import { Response } from 'express';

// Define a generic type for KitaJS components
// In @kitajs/html, components return a string (or a Promise of a string)
type Component<P = any> = (props: P) => string | Promise<string>;

/**
 * Helper to render a component to the Express response.
 * 
 * Overload for components with NO props.
 */
export function render(res: Response, component: () => string | Promise<string>): void;

/**
 * Helper to render a component to the Express response.
 * 
 * Overload for components WITH props.
 */
export function render<P>(res: Response, component: Component<P>, props: P): void;

/**
 * Implementation
 */
export async function render<P>(
  res: Response, 
  component: Component<P> | (() => string | Promise<string>), 
  props?: P
): Promise<void> {
  try {
    // Call the component function. 
    // If props are provided, pass them. If not, call it without args.
    const content = props ? (component as Component<P>)(props) : (component as () => string | Promise<string>)();

    // Resolve the content if it's a promise (for async components)
    const html = content instanceof Promise ? await content : content;

    res.send(html);
  } catch (err) {
    console.error('Render Error:', err);
    res.status(500).send('Internal Server Error');
  }
}
