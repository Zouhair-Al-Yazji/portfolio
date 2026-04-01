import React, { JSX, ComponentPropsWithoutRef } from 'react';
import { MDXRemote, MDXRemoteProps } from 'next-mdx-remote/rsc';
import { highlight } from 'sugar-high';
import CopyButton from './copy-button';

function Code({ children, ...props }: ComponentPropsWithoutRef<'code'>) {
  const codeHTML = highlight(children as string);
  return <code dangerouslySetInnerHTML={{ __html: codeHTML }} {...props} />;
}

function Pre({ children, ...props }: ComponentPropsWithoutRef<'pre'>) {
  // Extract text content from children (usually a <code> element)
  const codeElement = React.Children.only(children) as React.ReactElement<{
    children: string;
  }>;
  const content = codeElement.props.children;

  return (
    <div className='group relative'>
      <CopyButton content={content} />
      <pre {...props}>{children}</pre>
    </div>
  );
}

const components = {
  code: Code,
  pre: Pre,
};

export default function MdxContent(
  props: JSX.IntrinsicAttributes & MDXRemoteProps,
) {
  return (
    <MDXRemote
      {...props}
      components={{ ...components, ...(props.components || {}) }}
    />
  );
}
