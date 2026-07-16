import NextError, { type ErrorProps } from 'next/error';
import type { NextPageContext } from 'next';
import posthog from '@/lib/posthog';

type ErrorPageProps = ErrorProps & {
  err?: Error;
};

function GlobalError({ statusCode }: ErrorPageProps) {
  return <NextError statusCode={statusCode} />;
}

GlobalError.getInitialProps = async (context: NextPageContext): Promise<ErrorProps> => {
  const errorProps = await NextError.getInitialProps(context);

  if (context.err && typeof window !== 'undefined') {
    posthog.captureException(context.err);
  }

  return errorProps;
};

export default GlobalError;
