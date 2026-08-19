import { NavLink } from "react-router-dom";

const navigation = [
  {
    label: "Overview",
    path: "/admin",
  },
  {
    label: "Hero Banners",
    path: "/admin/hero",
  },
  {
    label: "Hero Settings",
    path: "/admin/hero/settings",
  },
];

export default function AdminSidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-50 hidden w-[250px] border-r border-white/10 bg-[#542505] lg:block">

      {/* =====================================================
          BRAND
      ===================================================== */}

      <div className="flex h-[72px] items-center border-b border-white/10 px-7">

        <div>
          <div className="font-playfair text-2xl text-[#F9F3E9]">
            MySoul
          </div>

          <div className="mt-0.5 font-poppins text-[7px] uppercase tracking-[0.25em] text-[#C98A3D]">
            Administration
          </div>
        </div>

      </div>


      {/* =====================================================
          NAVIGATION
      ===================================================== */}

      <nav className="px-4 py-7">

        <p className="mb-3 px-3 font-poppins text-[9px] font-semibold uppercase tracking-[0.2em] text-white/30">
          Workspace
        </p>

        <div className="space-y-1">

          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/admin"}
              className={({ isActive }) =>
                `
                flex
                h-11
                items-center
                border-l-2
                px-3
                font-poppins
                text-xs
                font-medium
                transition
                ${
                  isActive
                    ? "border-[#C98A3D] bg-white/10 text-[#F9F3E9]"
                    : "border-transparent text-white/55 hover:bg-white/5 hover:text-white"
                }
                `
              }
            >
              {item.label}
            </NavLink>
          ))}

        </div>

      </nav>


      {/* =====================================================
          BOTTOM
      ===================================================== */}

      <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 p-5">

        <p className="font-poppins text-[9px] leading-5 text-white/30">
          MySoul Content Management
          <br />
          Private administration workspace
        </p>

      </div>

    </aside>
  );
}