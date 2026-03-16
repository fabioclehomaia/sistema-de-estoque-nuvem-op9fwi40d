import { t as require_jsx_runtime } from "./jsx-runtime-_UUm3Kvc.js";
import "./react-dom-D3howuSn.js";
import { t as ArrowLeft } from "./arrow-left-BmG2jh1A.js";
import { t as ShieldAlert } from "./shield-alert-Bybd78Wr.js";
import { n as useAuthStore } from "./useAuthStore-BnSsO7p6.js";
import { I as Link, P as ChevronRight, R as useNavigate, _ as Button, t as useInventoryStore, z as useParams } from "./index-Bm8I09Fm.js";
import { a as CardHeader, n as CardContent, o as CardTitle, t as Card } from "./card-CbzcXmlH.js";
import { t as Progress } from "./progress-Dj0NDo9a.js";
//#region src/pages/SubAreas.tsx
var import_jsx_runtime = require_jsx_runtime();
function SubAreas() {
	const { areaId } = useParams();
	const navigate = useNavigate();
	const { user } = useAuthStore();
	const { areas, subAreas, products, counts } = useInventoryStore();
	const area = areas.find((a) => a.id === areaId);
	const areaSubAreas = subAreas.filter((sa) => sa.areaId === areaId);
	if (!area) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-uid": "src/pages/SubAreas.tsx:19:12",
		"data-prohibitions": "[]",
		className: "p-8 text-center",
		children: "Área não encontrada."
	});
	if (!(user?.role === "gestor" || user?.role === "lider") && !user?.assignedAreaIds?.includes(area.id)) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/SubAreas.tsx:25:7",
		"data-prohibitions": "[]",
		className: "flex flex-col items-center justify-center py-20 text-center space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, {
				"data-uid": "src/pages/SubAreas.tsx:26:9",
				"data-prohibitions": "[editContent]",
				className: "h-16 w-16 text-destructive"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				"data-uid": "src/pages/SubAreas.tsx:27:9",
				"data-prohibitions": "[]",
				className: "text-2xl font-bold",
				children: "Acesso Negado"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				"data-uid": "src/pages/SubAreas.tsx:28:9",
				"data-prohibitions": "[]",
				className: "text-muted-foreground",
				children: "Você não tem permissão para acessar esta área."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				"data-uid": "src/pages/SubAreas.tsx:29:9",
				"data-prohibitions": "[]",
				onClick: () => navigate("/areas"),
				children: "Voltar"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/SubAreas.tsx:35:5",
		"data-prohibitions": "[editContent]",
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-uid": "src/pages/SubAreas.tsx:36:7",
			"data-prohibitions": "[editContent]",
			className: "flex items-center gap-2 pb-2 border-b",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				"data-uid": "src/pages/SubAreas.tsx:37:9",
				"data-prohibitions": "[]",
				variant: "ghost",
				size: "icon",
				onClick: () => navigate("/areas"),
				className: "-ml-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
					"data-uid": "src/pages/SubAreas.tsx:38:11",
					"data-prohibitions": "[editContent]",
					className: "h-5 w-5"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/pages/SubAreas.tsx:40:9",
				"data-prohibitions": "[editContent]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					"data-uid": "src/pages/SubAreas.tsx:41:11",
					"data-prohibitions": "[editContent]",
					className: "text-xl font-bold tracking-tight",
					children: area.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					"data-uid": "src/pages/SubAreas.tsx:42:11",
					"data-prohibitions": "[]",
					className: "text-sm text-muted-foreground",
					children: "Selecione a sub-área para contagem."
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"data-uid": "src/pages/SubAreas.tsx:46:7",
			"data-prohibitions": "[editContent]",
			className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
			children: areaSubAreas.map((subArea) => {
				const totalProducts = products.length;
				const countedInSubArea = products.filter((p) => counts[p.id]?.[subArea.id] !== void 0).length;
				const progress = totalProducts > 0 ? countedInSubArea / totalProducts * 100 : 0;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					"data-uid": "src/pages/SubAreas.tsx:55:13",
					"data-prohibitions": "[editContent]",
					to: `/subareas/${subArea.id}`,
					className: "block group",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						"data-uid": "src/pages/SubAreas.tsx:56:15",
						"data-prohibitions": "[editContent]",
						className: "h-full transition-all duration-200 group-hover:border-primary/50 group-hover:shadow-md",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
							"data-uid": "src/pages/SubAreas.tsx:57:17",
							"data-prohibitions": "[editContent]",
							className: "flex flex-row items-center justify-between pb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								"data-uid": "src/pages/SubAreas.tsx:58:19",
								"data-prohibitions": "[editContent]",
								className: "flex items-center gap-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
									"data-uid": "src/pages/SubAreas.tsx:59:21",
									"data-prohibitions": "[editContent]",
									className: "text-lg",
									children: subArea.name
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
								"data-uid": "src/pages/SubAreas.tsx:61:19",
								"data-prohibitions": "[editContent]",
								className: "h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
							"data-uid": "src/pages/SubAreas.tsx:63:17",
							"data-prohibitions": "[editContent]",
							className: "pt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/SubAreas.tsx:64:19",
								"data-prohibitions": "[editContent]",
								className: "flex justify-between text-sm mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"data-uid": "src/pages/SubAreas.tsx:65:21",
									"data-prohibitions": "[]",
									className: "text-muted-foreground",
									children: "Progresso"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									"data-uid": "src/pages/SubAreas.tsx:66:21",
									"data-prohibitions": "[editContent]",
									className: "font-medium",
									children: [
										countedInSubArea,
										" / ",
										totalProducts,
										" itens"
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
								"data-uid": "src/pages/SubAreas.tsx:70:19",
								"data-prohibitions": "[editContent]",
								value: progress,
								className: "h-2"
							})]
						})]
					})
				}, subArea.id);
			})
		})]
	});
}
//#endregion
export { SubAreas as default };

//# sourceMappingURL=SubAreas-Dk4owY_v.js.map