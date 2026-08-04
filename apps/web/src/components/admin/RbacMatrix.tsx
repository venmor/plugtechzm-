import type { PermissionCode, RoleDefinition } from "@plugtechzm/shared";
import styles from "./Panel.module.css";

type RbacMatrixProps = {
  roles: RoleDefinition[];
  permissions: PermissionCode[];
};

export function RbacMatrix({ roles, permissions }: RbacMatrixProps) {
  return (
    <section className={styles.panel} id="rbac">
      <div className={styles.panelHeader}>
        <div>
          <p>RBAC</p>
          <h2>Configurable permissions</h2>
        </div>
        <button type="button">Edit role</button>
      </div>
      <div className={styles.tableScroller}>
        <table>
          <thead>
            <tr>
              <th>Role</th>
              {permissions.slice(0, 7).map((permission) => (
                <th key={permission}>{permission.replaceAll("_", " ")}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {roles.map((role) => (
              <tr key={role.role}>
                <td>{role.role}</td>
                {permissions.slice(0, 7).map((permission) => (
                  <td key={permission}>{role.permissions.includes(permission) ? "Yes" : "-"}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
