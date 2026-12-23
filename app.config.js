module.exports = ({ config }) => {
  const projectId =
    process.env.EXPO_PROJECT_ID ||
    (config.extra && config.extra.eas && config.extra.eas.projectId);
  const expoConfig = {
    ...config,
    runtimeVersion: { policy: "appVersion" },
  };

  if (projectId) {
    expoConfig.updates = {
      ...expoConfig.updates,
      url: `https://u.expo.dev/${projectId}`,
    };
    expoConfig.extra = {
      ...expoConfig.extra,
      eas: {
        ...((expoConfig.extra && expoConfig.extra.eas) || {}),
        projectId,
      },
    };
  }

  return expoConfig;
};
