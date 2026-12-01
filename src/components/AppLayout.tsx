import type { ReactNode } from 'react';
import { ExternalLink, FileText, Zap, type LucideIcon } from 'lucide-react';

export interface AppTabDefinition<T extends string> {
  id: T;
  label: string;
  icon: LucideIcon;
}

interface AppLayoutProps<T extends string> {
  title: string;
  tabs: AppTabDefinition<T>[];
  activeTab: T;
  onTabChange: (tab: T) => void;
  children: ReactNode;
}

export function AppLayout<T extends string>({ title, tabs, activeTab, onTabChange, children }: AppLayoutProps<T>) {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-inner">
          <div className="brand">
            <div className="brand-mark">
              <Zap size={20} strokeWidth={2.4} />
            </div>
            <div>
              <h1 className="brand-title">{title}</h1>
              <div className="brand-subtitle">REBT (RD 842/2002) · GUÍA-BT-19 &amp; Anexo 2</div>
            </div>
          </div>

          <nav className="nav-tabs" aria-label="Apartats de l'aplicació">
            {tabs.map((tab, idx) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  className={`nav-tab ${isActive ? 'active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onTabChange(tab.id)}
                >
                  <span className="nav-icon">
                    <Icon size={15} />
                  </span>
                  <span className="nav-num">0{idx + 1}</span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="app-main">{children}</main>

      <footer className="app-footer">
        <div className="footer-inner">
          <span>
            Basat en la documentació oficial del <strong>REBT (RD 842/2002)</strong>: ITC-BT-19, GUÍA-BT-19 (Rev. 2) i
            GUÍA-BT-ANEXO 2 (Rev. 2, febrer 2026).
          </span>
          <span className="footer-links">
            <a
              href="https://github.com/ddelapaz1/calcul-seccions-2/tree/main/docs"
              target="_blank"
              rel="noreferrer"
            >
              <FileText size={13} /> Documentació normativa
            </a>
            <a href="https://ddelapaz1.github.io/#modul-0962">
              <ExternalLink size={13} /> ddelapazhub · Mòdul 0962
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
