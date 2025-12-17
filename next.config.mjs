/** @type {import('next').NextConfig} */
const nextConfig = {
    webpack: (config, { isServer }) => {
        if (!isServer) {
            // Fixes npm packages that contain single quotes in their path
            config.module.rules.forEach((rule) => {
                if (rule.oneOf) {
                    rule.oneOf.forEach((r) => {
                        if (r.loader === "url-loader" || r.loader === "file-loader") {
                            r.options.esModule = false;
                        }
                    });
                }
            });

            // Fixes special characters in HTML files
            config.module.rules.push({
                test: /\.html$/,
                use: [
                    {
                        loader: "html-loader",
                        options: {
                            esModule: false,
                            minimize: true,
                            escapeEntities: true,
                        },
                    },
                ],
            });
        }

        return config;
    },
};

export default nextConfig;