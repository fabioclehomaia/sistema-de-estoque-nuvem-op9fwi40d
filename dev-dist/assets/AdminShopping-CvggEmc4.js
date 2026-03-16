import { a as __toESM, n as require_react, t as require_jsx_runtime } from "./jsx-runtime-_UUm3Kvc.js";
import "./useAuthStore-BnSsO7p6.js";
import { t as useInventoryStore } from "./index-DZPeaJB5.js";
import { a as CardHeader, n as CardContent, o as CardTitle, r as CardDescription, t as Card } from "./card-CbzcXmlH.js";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-CYnCaoWF.js";
import { t as Badge } from "./badge-6A6jmhGH.js";
//#region src/components/admin/AdminShopping.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function AdminShopping() {
	const { products, getTotalCount } = useInventoryStore();
	const shoppingList = (0, import_react.useMemo)(() => {
		return products.map((p) => {
			const current = getTotalCount(p.id);
			if (current < p.minStock) {
				const needed = p.minStock - current;
				return {
					...p,
					current,
					needed,
					estCost: needed * p.price
				};
			}
			return null;
		}).filter(Boolean);
	}, [products, getTotalCount]);
	const totalEstCost = shoppingList.reduce((acc, item) => acc + item.estCost, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-uid": "src/components/admin/AdminShopping.tsx:34:5",
		"data-prohibitions": "[editContent]",
		className: "space-y-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			"data-uid": "src/components/admin/AdminShopping.tsx:35:7",
			"data-prohibitions": "[editContent]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
				"data-uid": "src/components/admin/AdminShopping.tsx:36:9",
				"data-prohibitions": "[]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
					"data-uid": "src/components/admin/AdminShopping.tsx:37:11",
					"data-prohibitions": "[]",
					children: "Necessidade de Compras"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
					"data-uid": "src/components/admin/AdminShopping.tsx:38:11",
					"data-prohibitions": "[]",
					children: "Itens abaixo do estoque mínimo definido nos parâmetros."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				"data-uid": "src/components/admin/AdminShopping.tsx:40:9",
				"data-prohibitions": "[editContent]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"data-uid": "src/components/admin/AdminShopping.tsx:41:11",
					"data-prohibitions": "[editContent]",
					className: "rounded-md border overflow-hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
						"data-uid": "src/components/admin/AdminShopping.tsx:42:13",
						"data-prohibitions": "[editContent]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, {
							"data-uid": "src/components/admin/AdminShopping.tsx:43:15",
							"data-prohibitions": "[]",
							className: "bg-muted/50",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
								"data-uid": "src/components/admin/AdminShopping.tsx:44:17",
								"data-prohibitions": "[]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
										"data-uid": "src/components/admin/AdminShopping.tsx:45:19",
										"data-prohibitions": "[]",
										children: "Produto"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
										"data-uid": "src/components/admin/AdminShopping.tsx:46:19",
										"data-prohibitions": "[]",
										className: "text-center",
										children: "Atual"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
										"data-uid": "src/components/admin/AdminShopping.tsx:47:19",
										"data-prohibitions": "[]",
										className: "text-center",
										children: "Mínimo"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
										"data-uid": "src/components/admin/AdminShopping.tsx:48:19",
										"data-prohibitions": "[]",
										className: "text-center font-bold",
										children: "Comprar"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
										"data-uid": "src/components/admin/AdminShopping.tsx:49:19",
										"data-prohibitions": "[]",
										className: "text-right",
										children: "Custo Est. (R$)"
									})
								]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, {
							"data-uid": "src/components/admin/AdminShopping.tsx:52:15",
							"data-prohibitions": "[editContent]",
							children: [shoppingList.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
								"data-uid": "src/components/admin/AdminShopping.tsx:54:19",
								"data-prohibitions": "[editContent]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										"data-uid": "src/components/admin/AdminShopping.tsx:55:21",
										"data-prohibitions": "[editContent]",
										className: "font-medium",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/components/admin/AdminShopping.tsx:56:23",
											"data-prohibitions": "[editContent]",
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												"data-uid": "src/components/admin/AdminShopping.tsx:57:25",
												"data-prohibitions": "[editContent]",
												src: item.imageUrl,
												alt: "",
												className: "h-8 w-8 rounded-sm object-cover"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"data-uid": "src/components/admin/AdminShopping.tsx:62:25",
												"data-prohibitions": "[editContent]",
												children: item.name
											})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
										"data-uid": "src/components/admin/AdminShopping.tsx:65:21",
										"data-prohibitions": "[editContent]",
										className: "text-center text-destructive font-medium",
										children: [
											item.current,
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"data-uid": "src/components/admin/AdminShopping.tsx:66:38",
												"data-prohibitions": "[editContent]",
												className: "text-xs font-normal",
												children: item.unit
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
										"data-uid": "src/components/admin/AdminShopping.tsx:68:21",
										"data-prohibitions": "[editContent]",
										className: "text-center text-muted-foreground",
										children: [
											item.minStock,
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"data-uid": "src/components/admin/AdminShopping.tsx:69:39",
												"data-prohibitions": "[editContent]",
												className: "text-xs",
												children: item.unit
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										"data-uid": "src/components/admin/AdminShopping.tsx:71:21",
										"data-prohibitions": "[editContent]",
										className: "text-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
											"data-uid": "src/components/admin/AdminShopping.tsx:72:23",
											"data-prohibitions": "[editContent]",
											variant: "outline",
											className: "border-primary text-primary",
											children: [
												item.needed,
												" ",
												item.unit
											]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										"data-uid": "src/components/admin/AdminShopping.tsx:76:21",
										"data-prohibitions": "[editContent]",
										className: "text-right font-medium",
										children: item.estCost.toFixed(2)
									})
								]
							}, item.id)), shoppingList.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, {
								"data-uid": "src/components/admin/AdminShopping.tsx:82:19",
								"data-prohibitions": "[]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									"data-uid": "src/components/admin/AdminShopping.tsx:83:21",
									"data-prohibitions": "[]",
									colSpan: 5,
									className: "h-24 text-center text-muted-foreground",
									children: "Nenhum item abaixo do estoque mínimo."
								})
							})]
						})]
					})
				}), shoppingList.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"data-uid": "src/components/admin/AdminShopping.tsx:93:13",
					"data-prohibitions": "[editContent]",
					className: "mt-4 flex justify-end",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-uid": "src/components/admin/AdminShopping.tsx:94:15",
						"data-prohibitions": "[editContent]",
						className: "bg-primary/10 text-primary px-4 py-2 rounded-lg flex items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"data-uid": "src/components/admin/AdminShopping.tsx:95:17",
							"data-prohibitions": "[]",
							className: "font-medium text-sm",
							children: "Custo Total Estimado:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							"data-uid": "src/components/admin/AdminShopping.tsx:96:17",
							"data-prohibitions": "[editContent]",
							className: "text-xl font-bold",
							children: ["R$ ", totalEstCost.toFixed(2)]
						})]
					})
				})]
			})]
		})
	});
}
//#endregion
export { AdminShopping as default };

//# sourceMappingURL=AdminShopping-CvggEmc4.js.map