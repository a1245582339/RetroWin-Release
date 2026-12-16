import { MDXProvider } from '@mdx-js/react';
import { Content } from '@rspress/core/runtime';
import {
  HomeLayout as OriginalHomeLayout,
  getCustomMDXComponent,
} from '@rspress/core/theme-original';
import type { ComponentProps } from 'react';

export * from '@rspress/core/theme-original';

export function HomeLayout(props: ComponentProps<typeof OriginalHomeLayout>) {
  if (import.meta.env.SSG_MD) {
    return (
      <>
        <OriginalHomeLayout {...props} />
        {'\n\n'}
        <Content />
      </>
    );
  }

  return (
    <OriginalHomeLayout
      {...props}
      afterFeatures={
        <>
          {props.afterFeatures}
          <section className="retrowin-home-doc">
            <div className="rp-doc rspress-doc">
              <MDXProvider components={getCustomMDXComponent()}>
                <Content />
              </MDXProvider>
            </div>
          </section>
        </>
      }
    />
  );
}
