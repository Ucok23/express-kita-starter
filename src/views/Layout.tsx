import Html from '@kitajs/html';

export function Layout(props: Html.PropsWithChildren<{ title: string }>) {
  return (
    '<!DOCTYPE html>' +
    (
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title safe>{props.title}</title>
          <style>{`
          body { font-family: system-ui, sans-serif; padding: 2rem; max-width: 800px; margin: 0 auto; line-height: 1.5; }
          button { padding: 0.5rem 1rem; cursor: pointer; }
        `}</style>
        </head>
        <body safe>
          {props.children}
        </body>
      </html>
    )
  );
}
