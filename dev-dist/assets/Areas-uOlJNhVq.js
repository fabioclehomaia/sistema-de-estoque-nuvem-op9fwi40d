import { t as require_jsx_runtime } from "./jsx-runtime-_UUm3Kvc.js";
import "./react-dom-D3howuSn.js";
import { i as ChefHat, n as Warehouse, r as Package, t as Wine } from "./wine-DUnevcoM.js";
import { n as useAuthStore } from "./useAuthStore-Dda4ZR8N.js";
import { M as ChevronRight, P as Link, t as useInventoryStore } from "./index-Dgd453Od.js";
import { a as CardHeader, n as CardContent, o as CardTitle, t as Card } from "./card-DwaUp1JS.js";
import { t as Progress } from "./progress-_R6kHyw8.js";
//#region src/pages/Areas.tsx
var import_jsx_runtime = require_jsx_runtime();
var iconMap = {
	Package,
	ChefHat,
	Wine,
	Warehouse
};
function Areas() {
	const { user } = useAuthStore();
	const { areas, subAreas, products, counts } = useInventoryStore();
	const visibleAreas = user?.role === "gestor" || user?.role === "lider" ? areas : areas.filter((a) => user?.assignedAreaIds?.includes(a.id));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/Areas.tsx:25:5",
		"data-prohibitions": "[editContent]",
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-uid": "src/pages/Areas.tsx:26:7",
			"data-prohibitions": "[]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				"data-uid": "src/pages/Areas.tsx:27:9",
				"data-prohibitions": "[]",
				className: "text-2xl font-bold tracking-tight",
				children: "Selecione a Área"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				"data-uid": "src/pages/Areas.tsx:28:9",
				"data-prohibitions": "[]",
				className: "text-muted-foreground",
				children: "Escolha a área principal para realizar a contagem."
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-uid": "src/pages/Areas.tsx:31:7",
			"data-prohibitions": "[editContent]",
			className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
			children: [visibleAreas.map((area) => {
				const Icon = iconMap[area.iconName] || Package;
				const areaSubAreas = subAreas.filter((sa) => sa.areaId === area.id);
				const totalPossibleCounts = areaSubAreas.length * products.length;
				let actualCounts = 0;
				areaSubAreas.forEach((sa) => {
					actualCounts += products.filter((p) => counts[p.id]?.[sa.id] !== void 0).length;
				});
				const progress = totalPossibleCounts > 0 ? actualCounts / totalPossibleCounts * 100 : 0;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					"data-uid": "src/pages/Areas.tsx:46:13",
					"data-prohibitions": "[editContent]",
					to: `/areas/${area.id}`,
					className: "block group",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						"data-uid": "src/pages/Areas.tsx:47:15",
						"data-prohibitions": "[editContent]",
						className: "h-full transition-all duration-200 group-hover:border-primary/50 group-hover:shadow-md",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
							"data-uid": "src/pages/Areas.tsx:48:17",
							"data-prohibitions": "[editContent]",
							className: "flex flex-row items-center justify-between pb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/Areas.tsx:49:19",
								"data-prohibitions": "[editContent]",
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									"data-uid": "src/pages/Areas.tsx:50:21",
									"data-prohibitions": "[]",
									className: "flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										"data-uid": "src/pages/Areas.tsx:51:23",
										"data-prohibitions": "[editContent]",
										className: "h-5 w-5"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
									"data-uid": "src/pages/Areas.tsx:53:21",
									"data-prohibitions": "[editContent]",
									className: "text-lg",
									children: area.name
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
								"data-uid": "src/pages/Areas.tsx:55:19",
								"data-prohibitions": "[editContent]",
								className: "h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
							"data-uid": "src/pages/Areas.tsx:57:17",
							"data-prohibitions": "[editContent]",
							className: "pt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/Areas.tsx:58:19",
								"data-prohibitions": "[editContent]",
								className: "flex justify-between text-sm mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									"data-uid": "src/pages/Areas.tsx:59:21",
									"data-prohibitions": "[editContent]",
									className: "text-muted-foreground",
									children: [areaSubAreas.length, " Sub-áreas"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									"data-uid": "src/pages/Areas.tsx:60:21",
									"data-prohibitions": "[editContent]",
									className: "font-medium",
									children: [Math.round(progress), "% Concluído"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
								"data-uid": "src/pages/Areas.tsx:62:19",
								"data-prohibitions": "[editContent]",
								value: progress,
								className: "h-2"
							})]
						})]
					})
				}, area.id);
			}), visibleAreas.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-uid": "src/pages/Areas.tsx:69:11",
				"data-prohibitions": "[]",
				className: "col-span-full py-12 text-center text-muted-foreground border rounded-lg bg-card",
				children: "Você não possui áreas atribuídas para contagem."
			})]
		})]
	});
}
//#endregion
export { Areas as default };

//# sourceMappingURL=Areas-uOlJNhVq.js.map