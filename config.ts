import { generateDeploymentConfig } from "scripts";

const config = generateDeploymentConfig("plh_kids_teens_ug");

config.git = {
  content_repo: "https://github.com/ParentingForLifelongHealth/plh-kids-teens-app-ug-content.git",
  content_tag_latest: "1.0.0",
};

// Later folders win: a Uganda tab with the same flow_name replaces the shared one (whole tab).
config.google_drive.sheets_folders = [
  { id: "19wSspWYMbRc75een-kS0q0aq24--75u8", name: "library_app_menu" },
  { id: "1UXVz71HniwdtklFnGUEBzzj8ZHI9oQVo", name: "library_field_values" },
  { id: "1hZt4L2JosXHqzyAsKeG9QWzxQQf54kmF", name: "kids_teens_global V3" },
  { id: "1XBq4iGIZHEwzwPk3xbHDAm9WCesjR7kR", name: "library PLH onboarding" },
  { id: "1w3JQ5NzkDjQcapvTgBjcHUqjbriWpP-a", name: "modules_ug" },
];

config.google_drive.assets_folders = [];

config.android = {
  app_id: "international.idems.plh_kids_teens_ug",
  app_name: "ParentApp Uganda",
  zoom_enabled: true,
};

config.ios = {
  app_id: "international.idems.plh-kids-teens-ug",
  app_name: "ParentApp Uganda",
  zoom_enabled: true,
};

// Add later, once a Uganda Firebase project exists (needs encrypted/firebase.json):
// config.firebase = { config: loadEncryptedConfig("firebase.json") };
// config.auth = { provider: "firebase" };
// config.remote_assets = { provider: "firebase", bucketName: "plh-kids-teens-ug", folderName: "remote_assets" };
// config.error_logging = { dsn: "<Uganda GlitchTip DSN>" };

config.translations.translated_strings_path = "./app_data/translations_source/translated_strings";

config.api.db_name = "plh_kids_teens_ug";
config.app_data.output_path = "./app_data";

config.app_config.APP_SIDEMENU_DEFAULTS.enabled = false;
config.app_config.APP_LANGUAGES.default = "gb_en";
config.app_config.APP_SIDEMENU_DEFAULTS.title = "ParentApp";
config.app_config.APP_HEADER_DEFAULTS.title = "ParentApp";
config.app_config.APP_HEADER_DEFAULTS.hidden = true;
config.app_config.APP_FOOTER_DEFAULTS.template = "footer";
config.app_config.NOTIFICATION_DEFAULTS.title = "New message from ParentApp";
config.app_config.NOTIFICATION_DEFAULTS.text = "You have a new message from ParentApp";
config.app_config.APP_THEMES.available = ["plh_kids_teens"];
config.app_config.APP_THEMES.defaultThemeName = "plh_kids_teens";

export default config;
