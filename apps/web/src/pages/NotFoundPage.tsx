import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>404 - FC Barcelona</title>
      </Helmet>
      <div className="bg-white rounded-lg p-12 shadow-md border border-gray-200 text-center">
        <div className="text-8xl mb-4">🔵🔴</div>
        <h1 className="font-heading font-extrabold text-4xl text-barca-blue mb-3">404</h1>
        <p className="text-gray-500 mb-6">抱歉，这个页面不存在。也许它像梅西一样去了远方...</p>
        <Link
          to="/"
          className="inline-block bg-barca-blue text-white px-6 py-2 rounded-lg font-medium no-underline hover:bg-barca-blue-dark transition-colors"
        >
          返回首页
        </Link>
      </div>
    </>
  );
}
