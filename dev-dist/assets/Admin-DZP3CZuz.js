const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AdminDashboard-AV33T101.js","assets/jsx-runtime-_UUm3Kvc.js","assets/index-Dgd453Od.js","assets/preload-helper-t9NyTnoX.js","assets/dist-D_Ezqok-.js","assets/dist-DTRRvlta.js","assets/react-dom-D3howuSn.js","assets/dist-oOiughb7.js","assets/dist-D74atEuz.js","assets/dist-BizVtiVa.js","assets/dist-CrBT2J-l.js","assets/useAuthStore-Dda4ZR8N.js","assets/createLucideIcon-DsXWCZzV.js","assets/index-4ScOkT0K.css","assets/chart-DDHKajDZ.js","assets/card-DwaUp1JS.js","assets/AdminProducts-BmNCtZnO.js","assets/switch-BliA1iqY.js","assets/dist-BDFuLz2d.js","assets/trash-2-C7FJVK5F.js","assets/shield-alert-Bybd78Wr.js","assets/badge-BnYKc3pv.js","assets/table-ihLzuq-T.js","assets/AdminShopping-Rf6j3eli.js","assets/AdminCMV-R0PokPhE.js","assets/AdminUsers-Bffyo0iM.js","assets/select-BrtaZ2Wv.js","assets/mail-CmC_AEDD.js"])))=>i.map(i=>d[i]);
import { a as __toESM, n as require_react, t as require_jsx_runtime } from "./jsx-runtime-_UUm3Kvc.js";
import "./react-dom-D3howuSn.js";
import { t as __vitePreload } from "./preload-helper-t9NyTnoX.js";
import { t as ShieldAlert } from "./shield-alert-Bybd78Wr.js";
import { n as useAuthStore } from "./useAuthStore-Dda4ZR8N.js";
import { A as LoaderCircle } from "./index-Dgd453Od.js";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-D_--jW8B.js";
//#region src/pages/Admin.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var AdminDashboard = (0, import_react.lazy)(() => __vitePreload(() => import("./AdminDashboard-AV33T101.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15])));
var AdminProducts = (0, import_react.lazy)(() => __vitePreload(() => import("./AdminProducts-BmNCtZnO.js"), __vite__mapDeps([16,1,2,3,4,5,6,7,8,9,10,11,12,13,17,18,19,20,21,22])));
var AdminShopping = (0, import_react.lazy)(() => __vitePreload(() => import("./AdminShopping-Rf6j3eli.js"), __vite__mapDeps([23,1,2,3,4,5,6,7,8,9,10,11,12,13,21,15,22])));
var AdminCMV = (0, import_react.lazy)(() => __vitePreload(() => import("./AdminCMV-R0PokPhE.js"), __vite__mapDeps([24,1,2,3,4,5,6,7,8,9,10,11,12,13,15])));
var AdminUsers = (0, import_react.lazy)(() => __vitePreload(() => import("./AdminUsers-Bffyo0iM.js"), __vite__mapDeps([25,1,2,3,4,5,6,7,8,9,10,11,12,13,26,18,27,19,21,22])));
var TabFallback = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	"data-uid": "src/pages/Admin.tsx:13:3",
	"data-prohibitions": "[]",
	className: "flex h-[400px] w-full items-center justify-center rounded-lg border bg-card/50",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
		"data-uid": "src/pages/Admin.tsx:14:5",
		"data-prohibitions": "[editContent]",
		className: "h-8 w-8 animate-spin text-muted-foreground"
	})
});
function Admin() {
	const { user } = useAuthStore();
	const isGestor = user?.role === "gestor";
	const isLider = user?.role === "lider";
	if (!isGestor && !isLider) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/Admin.tsx:26:7",
		"data-prohibitions": "[]",
		className: "flex flex-col items-center justify-center py-20 text-center space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, {
				"data-uid": "src/pages/Admin.tsx:27:9",
				"data-prohibitions": "[editContent]",
				className: "h-16 w-16 text-destructive"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				"data-uid": "src/pages/Admin.tsx:28:9",
				"data-prohibitions": "[]",
				className: "text-2xl font-bold",
				children: "Acesso Restrito"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				"data-uid": "src/pages/Admin.tsx:29:9",
				"data-prohibitions": "[]",
				className: "text-muted-foreground",
				children: "Esta área é reservada para gestores e líderes."
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/Admin.tsx:35:5",
		"data-prohibitions": "[editContent]",
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-uid": "src/pages/Admin.tsx:36:7",
			"data-prohibitions": "[]",
			className: "flex items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, {
				"data-uid": "src/pages/Admin.tsx:37:9",
				"data-prohibitions": "[editContent]",
				className: "h-6 w-6 text-primary"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/pages/Admin.tsx:38:9",
				"data-prohibitions": "[]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					"data-uid": "src/pages/Admin.tsx:39:11",
					"data-prohibitions": "[]",
					className: "text-2xl font-bold tracking-tight",
					children: "Gestão & Resultados"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					"data-uid": "src/pages/Admin.tsx:40:11",
					"data-prohibitions": "[]",
					className: "text-muted-foreground",
					children: "Área restrita para administradores e líderes."
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			"data-uid": "src/pages/Admin.tsx:44:7",
			"data-prohibitions": "[editContent]",
			defaultValue: "dashboard",
			className: "w-full",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-uid": "src/pages/Admin.tsx:45:9",
				"data-prohibitions": "[editContent]",
				className: "overflow-x-auto pb-2 scrollbar-hide",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
					"data-uid": "src/pages/Admin.tsx:46:11",
					"data-prohibitions": "[editContent]",
					className: "w-max inline-flex justify-start",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							"data-uid": "src/pages/Admin.tsx:47:13",
							"data-prohibitions": "[]",
							value: "dashboard",
							children: "Dashboard Estratégico"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							"data-uid": "src/pages/Admin.tsx:48:13",
							"data-prohibitions": "[]",
							value: "products",
							children: "Parâmetros de Produtos"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							"data-uid": "src/pages/Admin.tsx:49:13",
							"data-prohibitions": "[]",
							value: "shopping",
							children: "Lista de Compras"
						}),
						isGestor && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							"data-uid": "src/pages/Admin.tsx:52:17",
							"data-prohibitions": "[]",
							value: "users",
							children: "Usuários e Permissões"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							"data-uid": "src/pages/Admin.tsx:53:17",
							"data-prohibitions": "[]",
							value: "cmv",
							children: "Cálculo CMV"
						})] })
					]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-uid": "src/pages/Admin.tsx:58:9",
				"data-prohibitions": "[editContent]",
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Suspense, {
					"data-uid": "src/pages/Admin.tsx:59:11",
					"data-prohibitions": "[editContent]",
					fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabFallback, {
						"data-uid": "src/pages/Admin.tsx:59:31",
						"data-prohibitions": "[editContent]"
					}),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
							"data-uid": "src/pages/Admin.tsx:60:13",
							"data-prohibitions": "[]",
							value: "dashboard",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminDashboard, {
								"data-uid": "src/pages/Admin.tsx:61:15",
								"data-prohibitions": "[editContent]"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
							"data-uid": "src/pages/Admin.tsx:63:13",
							"data-prohibitions": "[]",
							value: "products",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminProducts, {
								"data-uid": "src/pages/Admin.tsx:64:15",
								"data-prohibitions": "[editContent]"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
							"data-uid": "src/pages/Admin.tsx:66:13",
							"data-prohibitions": "[]",
							value: "shopping",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminShopping, {
								"data-uid": "src/pages/Admin.tsx:67:15",
								"data-prohibitions": "[editContent]"
							})
						}),
						isGestor && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
							"data-uid": "src/pages/Admin.tsx:71:17",
							"data-prohibitions": "[]",
							value: "users",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminUsers, {
								"data-uid": "src/pages/Admin.tsx:72:19",
								"data-prohibitions": "[editContent]"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
							"data-uid": "src/pages/Admin.tsx:74:17",
							"data-prohibitions": "[]",
							value: "cmv",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminCMV, {
								"data-uid": "src/pages/Admin.tsx:75:19",
								"data-prohibitions": "[editContent]"
							})
						})] })
					]
				})
			})]
		})]
	});
}
//#endregion
export { Admin as default };

//# sourceMappingURL=Admin-DZP3CZuz.js.map