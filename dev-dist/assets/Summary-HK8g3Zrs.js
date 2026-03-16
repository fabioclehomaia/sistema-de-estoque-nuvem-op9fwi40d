import { a as __toESM, n as require_react, t as require_jsx_runtime } from "./jsx-runtime-_UUm3Kvc.js";
import { t as createLucideIcon } from "./createLucideIcon-DsXWCZzV.js";
import { t as ShieldAlert } from "./shield-alert-Bybd78Wr.js";
import { n as useAuthStore } from "./useAuthStore-BnSsO7p6.js";
import { _ as Button, r as Input, t as useInventoryStore } from "./index-Bm8I09Fm.js";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-CYnCaoWF.js";
import { t as Badge } from "./badge-6A6jmhGH.js";
var Download = createLucideIcon("download", [
	["path", {
		d: "M12 15V3",
		key: "m9g1x1"
	}],
	["path", {
		d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
		key: "ih7n3h"
	}],
	["path", {
		d: "m7 10 5 5 5-5",
		key: "brsn70"
	}]
]);
var Funnel = createLucideIcon("funnel", [["path", {
	d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
	key: "sc7q7i"
}]]);
//#endregion
//#region src/pages/Summary.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function Summary() {
	const { user } = useAuthStore();
	const { products, areas, getAreaCount, getTotalCount } = useInventoryStore();
	const [search, setSearch] = (0, import_react.useState)("");
	const filteredProducts = (0, import_react.useMemo)(() => {
		return products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));
	}, [products, search]);
	if (!(user?.role === "gestor" || user?.role === "lider")) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/Summary.tsx:30:7",
		"data-prohibitions": "[]",
		className: "flex flex-col items-center justify-center py-20 text-center space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, {
				"data-uid": "src/pages/Summary.tsx:31:9",
				"data-prohibitions": "[editContent]",
				className: "h-16 w-16 text-destructive"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				"data-uid": "src/pages/Summary.tsx:32:9",
				"data-prohibitions": "[]",
				className: "text-2xl font-bold",
				children: "Acesso Restrito"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				"data-uid": "src/pages/Summary.tsx:33:9",
				"data-prohibitions": "[]",
				className: "text-muted-foreground",
				children: "Resumo consolidado visível apenas para líderes."
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/Summary.tsx:39:5",
		"data-prohibitions": "[editContent]",
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/pages/Summary.tsx:40:7",
				"data-prohibitions": "[]",
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-uid": "src/pages/Summary.tsx:41:9",
					"data-prohibitions": "[]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						"data-uid": "src/pages/Summary.tsx:42:11",
						"data-prohibitions": "[]",
						className: "text-2xl font-bold tracking-tight",
						children: "Resumo Consolidado"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						"data-uid": "src/pages/Summary.tsx:43:11",
						"data-prohibitions": "[]",
						className: "text-sm sm:text-base text-muted-foreground",
						children: "Visão geral de todas as áreas totalizadas."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-uid": "src/pages/Summary.tsx:47:9",
					"data-prohibitions": "[]",
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						"data-uid": "src/pages/Summary.tsx:48:11",
						"data-prohibitions": "[]",
						variant: "outline",
						className: "w-full sm:w-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, {
							"data-uid": "src/pages/Summary.tsx:49:13",
							"data-prohibitions": "[editContent]",
							className: "mr-2 h-4 w-4"
						}), " Filtros"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						"data-uid": "src/pages/Summary.tsx:51:11",
						"data-prohibitions": "[]",
						className: "w-full sm:w-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
							"data-uid": "src/pages/Summary.tsx:52:13",
							"data-prohibitions": "[editContent]",
							className: "mr-2 h-4 w-4"
						}), " Exportar"]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-uid": "src/pages/Summary.tsx:57:7",
				"data-prohibitions": "[]",
				className: "flex items-center space-x-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					"data-uid": "src/pages/Summary.tsx:58:9",
					"data-prohibitions": "[editContent]",
					placeholder: "Buscar produto...",
					value: search,
					onChange: (e) => setSearch(e.target.value),
					className: "max-w-sm"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-uid": "src/pages/Summary.tsx:66:7",
				"data-prohibitions": "[editContent]",
				className: "rounded-md border bg-card overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
					"data-uid": "src/pages/Summary.tsx:67:9",
					"data-prohibitions": "[editContent]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, {
						"data-uid": "src/pages/Summary.tsx:68:11",
						"data-prohibitions": "[editContent]",
						className: "bg-muted/50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
							"data-uid": "src/pages/Summary.tsx:69:13",
							"data-prohibitions": "[editContent]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									"data-uid": "src/pages/Summary.tsx:70:15",
									"data-prohibitions": "[]",
									className: "w-[250px] font-semibold whitespace-nowrap",
									children: "Produto"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									"data-uid": "src/pages/Summary.tsx:71:15",
									"data-prohibitions": "[]",
									className: "font-semibold whitespace-nowrap",
									children: "Und."
								}),
								areas.map((area) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									"data-uid": "src/pages/Summary.tsx:73:17",
									"data-prohibitions": "[editContent]",
									className: "text-center font-medium text-xs whitespace-nowrap",
									children: area.name.split(" ")[0]
								}, area.id)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									"data-uid": "src/pages/Summary.tsx:80:15",
									"data-prohibitions": "[]",
									className: "text-right font-bold text-primary whitespace-nowrap",
									children: "Soma Total"
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, {
						"data-uid": "src/pages/Summary.tsx:85:11",
						"data-prohibitions": "[editContent]",
						children: [filteredProducts.map((product) => {
							const total = getTotalCount(product.id);
							const isLowStock = total > 0 && total < product.minStock;
							const isZero = total === 0;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
								"data-uid": "src/pages/Summary.tsx:92:17",
								"data-prohibitions": "[editContent]",
								className: "hover:bg-muted/30",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										"data-uid": "src/pages/Summary.tsx:93:19",
										"data-prohibitions": "[editContent]",
										className: "font-medium whitespace-nowrap",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Summary.tsx:94:21",
											"data-prohibitions": "[editContent]",
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												"data-uid": "src/pages/Summary.tsx:95:23",
												"data-prohibitions": "[editContent]",
												src: product.imageUrl,
												alt: "",
												className: "h-8 w-8 rounded-sm object-cover"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"data-uid": "src/pages/Summary.tsx:100:23",
												"data-prohibitions": "[editContent]",
												className: "truncate max-w-[150px] sm:max-w-[250px]",
												children: product.name
											})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										"data-uid": "src/pages/Summary.tsx:105:19",
										"data-prohibitions": "[editContent]",
										className: "text-muted-foreground whitespace-nowrap",
										children: product.unit
									}),
									areas.map((area) => {
										const count = getAreaCount(product.id, area.id);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
											"data-uid": "src/pages/Summary.tsx:112:23",
											"data-prohibitions": "[editContent]",
											className: "text-center text-muted-foreground whitespace-nowrap",
											children: count !== void 0 ? count : "-"
										}, area.id);
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
										"data-uid": "src/pages/Summary.tsx:121:19",
										"data-prohibitions": "[editContent]",
										className: "text-right whitespace-nowrap",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Summary.tsx:122:21",
											"data-prohibitions": "[editContent]",
											className: "flex justify-end items-center gap-2",
											children: [
												isLowStock && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
													"data-uid": "src/pages/Summary.tsx:124:25",
													"data-prohibitions": "[]",
													variant: "outline",
													className: "border-warning text-warning",
													children: "Baixo"
												}),
												isZero && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
													"data-uid": "src/pages/Summary.tsx:129:25",
													"data-prohibitions": "[]",
													variant: "destructive",
													className: "bg-destructive/10 text-destructive border-transparent hover:bg-destructive/20",
													children: "Zerado"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"data-uid": "src/pages/Summary.tsx:136:23",
													"data-prohibitions": "[editContent]",
													className: `font-bold text-base ${isLowStock ? "text-warning" : isZero ? "text-destructive" : "text-foreground"}`,
													children: total
												})
											]
										})
									})
								]
							}, product.id);
						}), filteredProducts.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, {
							"data-uid": "src/pages/Summary.tsx:147:15",
							"data-prohibitions": "[]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								"data-uid": "src/pages/Summary.tsx:148:17",
								"data-prohibitions": "[]",
								colSpan: areas.length + 3,
								className: "h-24 text-center",
								children: "Nenhum resultado encontrado."
							})
						})]
					})]
				})
			})
		]
	});
}
//#endregion
export { Summary as default };

//# sourceMappingURL=Summary-HK8g3Zrs.js.map