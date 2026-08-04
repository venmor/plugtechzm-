import {
  allPermissions,
  branches,
  conditions,
  dashboardMetrics,
  products,
  roles,
  sampleAuditEvents,
  sampleOrderQueue,
} from "@plugtechzm/shared";
import { AdminMetricGrid } from "@/components/admin/AdminMetricGrid";
import { AuditTimeline } from "@/components/admin/AuditTimeline";
import { AdminFooter, AdminHeader } from "@/components/admin/AdminChrome";
import { InventoryBoard } from "@/components/admin/InventoryBoard";
import { ManagementSettingsPanel } from "@/components/admin/ManagementSettingsPanel";
import { OrdersPanel } from "@/components/admin/OrdersPanel";
import { ProductAdminTable } from "@/components/admin/ProductAdminTable";
import { RbacMatrix } from "@/components/admin/RbacMatrix";
import styles from "./admin.module.css";

export const metadata = {
  title: "Business Admin",
  description: "PlugTechZM admin dashboard for catalog, inventory, layby, orders, RBAC, audit logs, and branch operations.",
};

export default function AdminPage() {
  return (
    <>
      <AdminHeader />
      <main className={styles.page}>
        <section className={styles.hero}>
          <div>
            <p>Business management</p>
            <h1>Operations dashboard</h1>
            <span>Separated from the customer storefront for clearer workflows, permissions, and future authentication.</span>
          </div>
          <div className={styles.statusPanel}>
            <strong>Admin auth boundary</strong>
            <span>Next step: connect `/admin` to the NestJS `/api/v1/auth/login` and staff session guard.</span>
          </div>
        </section>

        <AdminMetricGrid metrics={dashboardMetrics} />

        <section className={styles.dashboardGrid}>
          <ProductAdminTable products={products} conditions={conditions} />
          <InventoryBoard products={products} branches={branches} />
          <OrdersPanel orders={sampleOrderQueue} />
          <ManagementSettingsPanel />
          <RbacMatrix roles={roles} permissions={allPermissions} />
          <AuditTimeline events={sampleAuditEvents} />
        </section>
      </main>
      <AdminFooter />
    </>
  );
}
