import { a as __toESM, n as require_react, t as require_jsx_runtime } from "./jsx-runtime-_UUm3Kvc.js";
import "./react-dom-D3howuSn.js";
import "./useAuthStore-BnSsO7p6.js";
import { n as Label, r as Input, t as useInventoryStore } from "./index-Bm8I09Fm.js";
import { a as CardHeader, n as CardContent, o as CardTitle, r as CardDescription, t as Card } from "./card-CbzcXmlH.js";
//#region src/components/admin/AdminCMV.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function AdminCMV() {
	const { products, getTotalCount } = useInventoryStore();
	const [revenue, setRevenue] = (0, import_react.useState)(12e4);
	const [purchases, setPurchases] = (0, import_react.useState)(25e3);
	const cmvProducts = products.filter((p) => p.compoeCMV);
	const opProducts = products.filter((p) => !p.compoeCMV);
	const initialInventory = cmvProducts.reduce((acc, p) => acc + p.initialStock * p.price, 0);
	const finalInventory = cmvProducts.reduce((acc, p) => acc + getTotalCount(p.id) * p.price, 0);
	const cmvValue = initialInventory + purchases - finalInventory;
	const cmvPercentage = revenue > 0 ? cmvValue / revenue * 100 : 0;
	const opTotalValue = opProducts.reduce((acc, p) => acc + getTotalCount(p.id) * p.price, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/components/admin/AdminCMV.tsx:24:5",
		"data-prohibitions": "[editContent]",
		className: "grid gap-6 md:grid-cols-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				"data-uid": "src/components/admin/AdminCMV.tsx:25:7",
				"data-prohibitions": "[]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					"data-uid": "src/components/admin/AdminCMV.tsx:26:9",
					"data-prohibitions": "[]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						"data-uid": "src/components/admin/AdminCMV.tsx:27:11",
						"data-prohibitions": "[]",
						children: "Entradas do Período"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
						"data-uid": "src/components/admin/AdminCMV.tsx:28:11",
						"data-prohibitions": "[]",
						children: "Informe os dados financeiros para calcular o CMV."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					"data-uid": "src/components/admin/AdminCMV.tsx:30:9",
					"data-prohibitions": "[]",
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-uid": "src/components/admin/AdminCMV.tsx:31:11",
						"data-prohibitions": "[]",
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							"data-uid": "src/components/admin/AdminCMV.tsx:32:13",
							"data-prohibitions": "[]",
							children: "Faturamento (R$)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							"data-uid": "src/components/admin/AdminCMV.tsx:33:13",
							"data-prohibitions": "[editContent]",
							type: "number",
							value: revenue,
							onChange: (e) => setRevenue(Number(e.target.value)),
							className: "text-lg"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-uid": "src/components/admin/AdminCMV.tsx:40:11",
						"data-prohibitions": "[]",
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							"data-uid": "src/components/admin/AdminCMV.tsx:41:13",
							"data-prohibitions": "[]",
							children: "Compras do Período (R$)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							"data-uid": "src/components/admin/AdminCMV.tsx:42:13",
							"data-prohibitions": "[editContent]",
							type: "number",
							value: purchases,
							onChange: (e) => setPurchases(Number(e.target.value)),
							className: "text-lg"
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				"data-uid": "src/components/admin/AdminCMV.tsx:52:7",
				"data-prohibitions": "[editContent]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					"data-uid": "src/components/admin/AdminCMV.tsx:53:9",
					"data-prohibitions": "[]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						"data-uid": "src/components/admin/AdminCMV.tsx:54:11",
						"data-prohibitions": "[]",
						children: "Resultado CMV"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
						"data-uid": "src/components/admin/AdminCMV.tsx:55:11",
						"data-prohibitions": "[]",
						children: "Custo da Mercadoria Vendida (Somente itens elegíveis)."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					"data-uid": "src/components/admin/AdminCMV.tsx:57:9",
					"data-prohibitions": "[editContent]",
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-uid": "src/components/admin/AdminCMV.tsx:58:11",
							"data-prohibitions": "[editContent]",
							className: "flex justify-between items-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-uid": "src/components/admin/AdminCMV.tsx:59:13",
								"data-prohibitions": "[]",
								className: "text-muted-foreground",
								children: "Estoque Inicial"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								"data-uid": "src/components/admin/AdminCMV.tsx:60:13",
								"data-prohibitions": "[editContent]",
								className: "font-medium",
								children: ["R$ ", initialInventory.toFixed(2)]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-uid": "src/components/admin/AdminCMV.tsx:62:11",
							"data-prohibitions": "[editContent]",
							className: "flex justify-between items-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-uid": "src/components/admin/AdminCMV.tsx:63:13",
								"data-prohibitions": "[]",
								className: "text-muted-foreground",
								children: "(+) Compras"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								"data-uid": "src/components/admin/AdminCMV.tsx:64:13",
								"data-prohibitions": "[editContent]",
								className: "font-medium",
								children: ["R$ ", purchases.toFixed(2)]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-uid": "src/components/admin/AdminCMV.tsx:66:11",
							"data-prohibitions": "[editContent]",
							className: "flex justify-between items-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-uid": "src/components/admin/AdminCMV.tsx:67:13",
								"data-prohibitions": "[]",
								className: "text-muted-foreground",
								children: "(-) Estoque Final"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								"data-uid": "src/components/admin/AdminCMV.tsx:68:13",
								"data-prohibitions": "[editContent]",
								className: "font-medium",
								children: ["R$ ", finalInventory.toFixed(2)]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-uid": "src/components/admin/AdminCMV.tsx:70:11",
							"data-prohibitions": "[editContent]",
							className: "pt-4 border-t flex justify-between items-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-uid": "src/components/admin/AdminCMV.tsx:71:13",
								"data-prohibitions": "[]",
								className: "font-bold text-lg",
								children: "Índice CMV"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								"data-uid": "src/components/admin/AdminCMV.tsx:72:13",
								"data-prohibitions": "[editContent]",
								className: `text-2xl font-bold ${cmvPercentage > 35 ? "text-destructive" : "text-success"}`,
								children: [cmvPercentage.toFixed(1), "%"]
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				"data-uid": "src/components/admin/AdminCMV.tsx:81:7",
				"data-prohibitions": "[editContent]",
				className: "md:col-span-2 border-primary/20 bg-primary/5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					"data-uid": "src/components/admin/AdminCMV.tsx:82:9",
					"data-prohibitions": "[]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						"data-uid": "src/components/admin/AdminCMV.tsx:83:11",
						"data-prohibitions": "[]",
						className: "text-primary",
						children: "Custos Operacionais Em Estoque"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
						"data-uid": "src/components/admin/AdminCMV.tsx:84:11",
						"data-prohibitions": "[]",
						children: "Valor imobilizado em itens que não compõem o CMV (ex: limpeza, escritório)."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
					"data-uid": "src/components/admin/AdminCMV.tsx:88:9",
					"data-prohibitions": "[editContent]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-uid": "src/components/admin/AdminCMV.tsx:89:11",
						"data-prohibitions": "[editContent]",
						className: "text-4xl font-bold text-primary",
						children: ["R$ ", opTotalValue.toFixed(2)]
					})
				})]
			})
		]
	});
}
//#endregion
export { AdminCMV as default };

//# sourceMappingURL=AdminCMV-DYfwh5Y1.js.map