module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'pbs.twimg.com', // TODO: change the media export before committing to master
        port: '',
        pathname: '/media/**'
      },
      {
        protocol: 'https',
        hostname: 'replicate.delivery',
        port: '',
        pathname: '/**'
      },
      {
        protocol: 'https',
        hostname: 'dmwxpepuhcqpv.cloudfront.net',
        port: '',
        pathname: '/**'
      },
      {
        protocol: 'https', 
        hostname: 'static.passthru.ai',
        port: '',
        pathname: '/**'
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '54321',
        pathname: '/storage/v1/object/public/**'
      },
      {
        protocol: 'https',
        hostname: 'fal.media',
        port: '',
        pathname: '/files/**'
      },
      {
        protocol: 'https',
        hostname: 'passthru.ai',
        port: '',
        pathname: '/favicon.ico'
			},
			{
				protocol: 'https',
				hostname: '*',
				port: '',
				pathname: '**/*.png',
			},
			{
				protocol: 'https',
				hostname: '*',
				port: '',
				pathname: '**/*.jpg',
			},
    ]
  },
  output: 'standalone',
};
