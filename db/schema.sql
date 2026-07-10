CREATE TABLE IF NOT EXISTS admins (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  username VARCHAR(80) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  last_login_at TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS admin_sessions (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  admin_id BIGINT UNSIGNED NOT NULL,
  token_hash CHAR(64) NOT NULL UNIQUE,
  expires_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_admin_sessions_expires (expires_at),
  CONSTRAINT fk_admin_sessions_admin
    FOREIGN KEY (admin_id) REFERENCES admins(id)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS leads (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(80) NOT NULL,
  phone VARCHAR(40) NULL,
  wechat VARCHAR(80) NULL,
  email VARCHAR(120) NULL,
  identity_label VARCHAR(120) NULL,
  need_scene VARCHAR(120) NULL,
  message TEXT NULL,
  source VARCHAR(80) NOT NULL DEFAULT 'website',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_leads_created_at (created_at),
  INDEX idx_leads_need_scene (need_scene)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS tools (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  title VARCHAR(120) NOT NULL,
  category VARCHAR(80) NOT NULL,
  description TEXT NOT NULL,
  action_label VARCHAR(80) NOT NULL DEFAULT '查看工具',
  link_url VARCHAR(255) NOT NULL DEFAULT '#contact',
  status ENUM('draft', 'published') NOT NULL DEFAULT 'published',
  sort_order INT NOT NULL DEFAULT 100,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_tools_status_sort (status, sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS articles (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  title VARCHAR(180) NOT NULL,
  slug VARCHAR(190) NOT NULL UNIQUE,
  category VARCHAR(80) NOT NULL,
  summary TEXT NOT NULL,
  content MEDIUMTEXT NULL,
  status ENUM('draft', 'published') NOT NULL DEFAULT 'published',
  published_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  sort_order INT NOT NULL DEFAULT 100,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_articles_status_sort (status, sort_order, published_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS settings (
  setting_key VARCHAR(80) NOT NULL,
  setting_value TEXT NOT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (setting_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO settings (setting_key, setting_value) VALUES
  ('site_title', 'AI科研工具箱'),
  ('site_subtitle', '科研写作、职称文章、本科毕设与 AI 工具导航'),
  ('wechat_id', 'WECHAT_ID_PLACEHOLDER'),
  ('wechat_note', '添加微信领取 AI 写作工具清单、提示词模板和更新提醒。'),
  ('site_notice', '本站分享知识、工具流程和检查方法，不提供代写、代投、包发表或结果承诺。')
ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value);

INSERT INTO tools (title, category, description, action_label, link_url, sort_order) VALUES
  ('选题生成器', '职称文章', '从岗位经验、工作记录和行业问题里拆出可讨论、可验证的文章选题方向。', '提交需求', '#contact', 10),
  ('文章大纲助手', '写作流程', '把主题拆成摘要、背景、问题、方法、结果、讨论和结论结构。', '查看流程', '#workflow', 20),
  ('AI 提示词库', 'AI技巧', '覆盖选题、扩纲、资料整理、表达优化、逻辑检查和风险排查。', '领取清单', '#contact', 30),
  ('文献整理表', '资料整理', '把文献观点、方法、结论和可引用信息整理成后续可复用的表格。', '获取模板', '#contact', 40),
  ('本科毕设任务拆解', '本科毕设', '拆解开题、文献综述、正文框架、图表和答辩材料准备路径。', '填写需求', '#contact', 50),
  ('修改检查清单', '风险检查', '检查事实依据、结构完整、AI 痕迹、格式规范和夸张表达。', '查看边界', '#faq', 60)
ON DUPLICATE KEY UPDATE title = title;

INSERT INTO articles (title, slug, category, summary, content, sort_order) VALUES
  ('AI 能帮文章写到哪一步，哪些事情不能交给 AI', 'ai-writing-boundary', 'AI 写作边界', '解释 AI 在选题、扩纲、资料整理和表达优化中的边界，提醒用户保留人工核验。', 'AI 可以帮助整理思路、生成检查清单和优化表达，但事实、数据、引用和最终责任必须由使用者核验。', 10),
  ('不会选题时，如何从岗位经验里找到可写问题', 'professional-title-topic', '职称文章选题', '面向需要文章评职称的人群，把真实工作经验拆成可写的问题、方法和结果。', '先列出工作场景，再提取痛点、改进方法、结果数据和可复盘经验，避免空泛选题。', 20),
  ('本科毕设从开题到答辩的任务拆解', 'undergraduate-project-guide', '本科毕设', '把开题、文献综述、正文、图表、结论和答辩 PPT 分阶段处理。', '本科毕设应从任务书要求出发，建立进度表和材料清单，逐步完成可检查的成果。', 30)
ON DUPLICATE KEY UPDATE slug = slug;
