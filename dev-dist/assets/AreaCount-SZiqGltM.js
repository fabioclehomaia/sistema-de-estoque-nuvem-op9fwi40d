import { a as __toESM, n as require_react, t as require_jsx_runtime } from "./jsx-runtime-_UUm3Kvc.js";
import "./react-dom-D3howuSn.js";
import { t as createLucideIcon } from "./createLucideIcon-DsXWCZzV.js";
import { t as ArrowLeft } from "./arrow-left-BmG2jh1A.js";
import { n as Plus } from "./dist-BDFuLz2d.js";
import { c as cn } from "./useAuthStore-BnSsO7p6.js";
import { N as CircleCheck, O as useToast, R as useNavigate, _ as Button, a as DialogContent, c as DialogHeader, i as Dialog, l as DialogTitle, n as Label, o as DialogDescription, r as Input, s as DialogFooter, t as useInventoryStore, z as useParams } from "./index-DZPeaJB5.js";
import { t as Card } from "./card-CbzcXmlH.js";
import { t as Switch } from "./switch-zFQZA-KA.js";
import { i as TabsTrigger, r as TabsList, t as Tabs } from "./tabs-itJPbE3o.js";
var Minus = createLucideIcon("minus", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}]]);
var Search = createLucideIcon("search", [["path", {
	d: "m21 21-4.34-4.34",
	key: "14j7rj"
}], ["circle", {
	cx: "11",
	cy: "11",
	r: "8",
	key: "4ej97u"
}]]);
var TriangleAlert = createLucideIcon("triangle-alert", [
	["path", {
		d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
		key: "wmoenq"
	}],
	["path", {
		d: "M12 9v4",
		key: "juzpu7"
	}],
	["path", {
		d: "M12 17h.01",
		key: "p32p05"
	}]
]);
//#endregion
//#region src/components/ProductCard.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function ProductCard({ product, initialValue, onChange }) {
	const [val, setVal] = (0, import_react.useState)(initialValue !== void 0 ? String(initialValue) : "");
	const [isZero, setIsZero] = (0, import_react.useState)(initialValue === 0);
	const [glow, setGlow] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (initialValue !== void 0 && String(initialValue) !== val) {
			setVal(String(initialValue));
			setIsZero(initialValue === 0);
		}
	}, [initialValue]);
	const triggerGlow = () => {
		setGlow(true);
		setTimeout(() => setGlow(false), 800);
	};
	const handleUpdate = (newValue) => {
		setVal(newValue);
		const num = parseInt(newValue, 10);
		if (!isNaN(num)) {
			setIsZero(num === 0);
			onChange(num);
		} else if (newValue === "") {
			setIsZero(false);
			onChange(void 0);
		}
		triggerGlow();
	};
	const increment = () => handleUpdate(String(parseInt(val || "0", 10) + 1));
	const decrement = () => handleUpdate(String(Math.max(0, parseInt(val || "0", 10) - 1)));
	const currentNum = parseInt(val, 10);
	const showWarning = !isNaN(currentNum) && (currentNum > product.avgStock * 1.5 || currentNum < product.avgStock * .5 && currentNum !== 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		"data-uid": "src/components/ProductCard.tsx:57:5",
		"data-prohibitions": "[editContent]",
		className: cn("overflow-hidden transition-all duration-200 hover:shadow-md", glow && "animate-input-glow"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-uid": "src/components/ProductCard.tsx:63:7",
			"data-prohibitions": "[editContent]",
			className: "flex items-center gap-4 p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					"data-uid": "src/components/ProductCard.tsx:64:9",
					"data-prohibitions": "[editContent]",
					src: product.imageUrl,
					alt: product.name,
					className: "h-16 w-16 rounded-md object-cover border"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-uid": "src/components/ProductCard.tsx:69:9",
					"data-prohibitions": "[editContent]",
					className: "flex-1 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						"data-uid": "src/components/ProductCard.tsx:70:11",
						"data-prohibitions": "[editContent]",
						className: "font-semibold text-base truncate",
						children: product.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						"data-uid": "src/components/ProductCard.tsx:71:11",
						"data-prohibitions": "[editContent]",
						className: "text-sm text-muted-foreground",
						children: [
							"Média Histórica: ",
							product.avgStock,
							" ",
							product.unit
						]
					})]
				}),
				showWarning && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"data-uid": "src/components/ProductCard.tsx:76:11",
					"data-prohibitions": "[]",
					className: "flex h-8 w-8 items-center justify-center rounded-full bg-warning/20 text-warning",
					title: "Valor muito diferente da média",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
						"data-uid": "src/components/ProductCard.tsx:80:13",
						"data-prohibitions": "[editContent]",
						className: "h-5 w-5"
					})
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"data-uid": "src/components/ProductCard.tsx:85:7",
			"data-prohibitions": "[editContent]",
			className: "bg-muted/50 p-4 flex flex-col gap-4 border-t",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/components/ProductCard.tsx:86:9",
				"data-prohibitions": "[editContent]",
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-uid": "src/components/ProductCard.tsx:87:11",
					"data-prohibitions": "[]",
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
						"data-uid": "src/components/ProductCard.tsx:88:13",
						"data-prohibitions": "[editContent]",
						id: `zero-${product.id}`,
						checked: isZero,
						onCheckedChange: (c) => {
							setIsZero(c);
							if (c) handleUpdate("0");
							else handleUpdate("");
						}
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						"data-uid": "src/components/ProductCard.tsx:97:13",
						"data-prohibitions": "[]",
						htmlFor: `zero-${product.id}`,
						className: "text-sm font-medium",
						children: "Zerar Estoque"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-uid": "src/components/ProductCard.tsx:102:11",
					"data-prohibitions": "[editContent]",
					className: "flex flex-col items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-uid": "src/components/ProductCard.tsx:103:13",
						"data-prohibitions": "[]",
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								"data-uid": "src/components/ProductCard.tsx:104:15",
								"data-prohibitions": "[]",
								variant: "outline",
								size: "icon",
								className: "h-10 w-10 shrink-0",
								onClick: decrement,
								disabled: isZero,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, {
									"data-uid": "src/components/ProductCard.tsx:111:17",
									"data-prohibitions": "[editContent]",
									className: "h-4 w-4"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								"data-uid": "src/components/ProductCard.tsx:113:15",
								"data-prohibitions": "[editContent]",
								type: "number",
								value: val,
								onChange: (e) => handleUpdate(e.target.value),
								placeholder: "Qtd",
								disabled: isZero,
								className: "text-center font-semibold text-lg h-10 w-20 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								"data-uid": "src/components/ProductCard.tsx:121:15",
								"data-prohibitions": "[]",
								variant: "outline",
								size: "icon",
								className: "h-10 w-10 shrink-0",
								onClick: increment,
								disabled: isZero,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
									"data-uid": "src/components/ProductCard.tsx:128:17",
									"data-prohibitions": "[editContent]",
									className: "h-4 w-4"
								})
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"data-uid": "src/components/ProductCard.tsx:131:13",
						"data-prohibitions": "[editContent]",
						className: "text-xs text-muted-foreground mt-1 font-medium",
						children: product.unit
					})]
				})]
			})
		})]
	});
}
//#endregion
//#region src/pages/AreaCount.tsx
function AreaCount() {
	const { id } = useParams();
	const navigate = useNavigate();
	const { toast } = useToast();
	const { areas, subAreas, categories, products, getSubAreaCount, setCount } = useInventoryStore();
	const [activeTab, setActiveTab] = (0, import_react.useState)("all");
	const [search, setSearch] = (0, import_react.useState)("");
	const [isConfirmOpen, setIsConfirmOpen] = (0, import_react.useState)(false);
	const subArea = (0, import_react.useMemo)(() => subAreas.find((sa) => sa.id === id), [subAreas, id]);
	const area = (0, import_react.useMemo)(() => subArea ? areas.find((a) => a.id === subArea.areaId) : null, [subArea, areas]);
	const filteredProducts = (0, import_react.useMemo)(() => {
		return products.filter((p) => {
			const matchesTab = activeTab === "all" || p.categoryId === activeTab;
			const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
			return matchesTab && matchesSearch;
		});
	}, [
		products,
		activeTab,
		search
	]);
	if (!subArea || !area) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-uid": "src/pages/AreaCount.tsx:44:12",
		"data-prohibitions": "[]",
		className: "p-8 text-center",
		children: "Sub-área não encontrada."
	});
	const countedItems = products.filter((p) => getSubAreaCount(p.id, subArea.id) !== void 0).length;
	const totalItems = products.length;
	const isComplete = countedItems === totalItems;
	const handleFinish = () => {
		setIsConfirmOpen(false);
		toast({
			title: "Contagem Salva",
			description: `A contagem da sub-área ${subArea.name} foi registrada.`,
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
				"data-uid": "src/pages/AreaCount.tsx:58:15",
				"data-prohibitions": "[editContent]",
				className: "text-success h-5 w-5"
			})
		});
		navigate(`/areas/${area.id}`);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/AreaCount.tsx:64:5",
		"data-prohibitions": "[editContent]",
		className: "space-y-4 pb-20 md:pb-6 relative",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/pages/AreaCount.tsx:65:7",
				"data-prohibitions": "[editContent]",
				className: "flex items-center gap-2 pb-2 border-b",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					"data-uid": "src/pages/AreaCount.tsx:66:9",
					"data-prohibitions": "[]",
					variant: "ghost",
					size: "icon",
					onClick: () => navigate(`/areas/${area.id}`),
					className: "-ml-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
						"data-uid": "src/pages/AreaCount.tsx:72:11",
						"data-prohibitions": "[editContent]",
						className: "h-5 w-5"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-uid": "src/pages/AreaCount.tsx:74:9",
					"data-prohibitions": "[editContent]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						"data-uid": "src/pages/AreaCount.tsx:75:11",
						"data-prohibitions": "[editContent]",
						className: "text-xl font-bold tracking-tight",
						children: [
							area.name,
							" / ",
							subArea.name
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						"data-uid": "src/pages/AreaCount.tsx:78:11",
						"data-prohibitions": "[]",
						className: "text-sm text-muted-foreground",
						children: "Contagem em andamento"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/pages/AreaCount.tsx:82:7",
				"data-prohibitions": "[editContent]",
				className: "sticky top-16 z-20 bg-background/95 backdrop-blur pt-2 pb-4 space-y-4 -mx-4 px-4 md:mx-0 md:px-0 border-b md:border-none",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-uid": "src/pages/AreaCount.tsx:83:9",
					"data-prohibitions": "[]",
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
						"data-uid": "src/pages/AreaCount.tsx:84:11",
						"data-prohibitions": "[editContent]",
						className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						"data-uid": "src/pages/AreaCount.tsx:85:11",
						"data-prohibitions": "[editContent]",
						placeholder: "Buscar produto...",
						className: "pl-9 bg-card",
						value: search,
						onChange: (e) => setSearch(e.target.value)
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
					"data-uid": "src/pages/AreaCount.tsx:93:9",
					"data-prohibitions": "[editContent]",
					value: activeTab,
					onValueChange: setActiveTab,
					className: "w-full",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-uid": "src/pages/AreaCount.tsx:94:11",
						"data-prohibitions": "[editContent]",
						className: "overflow-x-auto pb-2 scrollbar-hide",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
							"data-uid": "src/pages/AreaCount.tsx:95:13",
							"data-prohibitions": "[editContent]",
							className: "w-max inline-flex",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
								"data-uid": "src/pages/AreaCount.tsx:96:15",
								"data-prohibitions": "[]",
								value: "all",
								children: "Todos"
							}), categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
								"data-uid": "src/pages/AreaCount.tsx:98:17",
								"data-prohibitions": "[editContent]",
								value: c.id,
								children: c.name
							}, c.id))]
						})
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/pages/AreaCount.tsx:107:7",
				"data-prohibitions": "[editContent]",
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
				children: [filteredProducts.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, {
					"data-uid": "src/pages/AreaCount.tsx:109:11",
					"data-prohibitions": "[editContent]",
					product,
					initialValue: getSubAreaCount(product.id, subArea.id),
					onChange: (val) => setCount(product.id, subArea.id, val)
				}, product.id)), filteredProducts.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"data-uid": "src/pages/AreaCount.tsx:117:11",
					"data-prohibitions": "[]",
					className: "col-span-full py-12 text-center text-muted-foreground",
					children: "Nenhum produto encontrado."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-uid": "src/pages/AreaCount.tsx:123:7",
				"data-prohibitions": "[]",
				className: "fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] left-0 right-0 p-4 md:static md:p-0 md:mt-8 z-30 pointer-events-none flex justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					"data-uid": "src/pages/AreaCount.tsx:124:9",
					"data-prohibitions": "[]",
					size: "lg",
					className: "w-full max-w-sm shadow-elevation pointer-events-auto rounded-full md:rounded-md h-14 md:h-12 text-base font-semibold",
					onClick: () => setIsConfirmOpen(true),
					children: "Finalizar Contagem"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				"data-uid": "src/pages/AreaCount.tsx:133:7",
				"data-prohibitions": "[editContent]",
				open: isConfirmOpen,
				onOpenChange: setIsConfirmOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					"data-uid": "src/pages/AreaCount.tsx:134:9",
					"data-prohibitions": "[editContent]",
					className: "sm:max-w-[425px]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
							"data-uid": "src/pages/AreaCount.tsx:135:11",
							"data-prohibitions": "[editContent]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
								"data-uid": "src/pages/AreaCount.tsx:136:13",
								"data-prohibitions": "[]",
								children: "Confirmar Contagem"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, {
								"data-uid": "src/pages/AreaCount.tsx:137:13",
								"data-prohibitions": "[editContent]",
								children: [
									"Resumo do levantamento da sub-área ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										"data-uid": "src/pages/AreaCount.tsx:138:50",
										"data-prohibitions": "[editContent]",
										children: subArea.name
									}),
									"."
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-uid": "src/pages/AreaCount.tsx:142:11",
							"data-prohibitions": "[editContent]",
							className: "grid gap-4 py-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/pages/AreaCount.tsx:143:13",
									"data-prohibitions": "[editContent]",
									className: "flex flex-col items-center justify-center p-6 bg-muted/50 rounded-lg border",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-uid": "src/pages/AreaCount.tsx:144:15",
										"data-prohibitions": "[editContent]",
										className: "text-4xl font-bold mb-1",
										children: [
											countedItems,
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												"data-uid": "src/pages/AreaCount.tsx:146:17",
												"data-prohibitions": "[editContent]",
												className: "text-xl text-muted-foreground font-normal",
												children: ["/ ", totalItems]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										"data-uid": "src/pages/AreaCount.tsx:148:15",
										"data-prohibitions": "[]",
										className: "text-sm text-muted-foreground",
										children: "Produtos contados"
									})]
								}),
								!isComplete && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/pages/AreaCount.tsx:152:15",
									"data-prohibitions": "[editContent]",
									className: "flex items-start gap-3 p-3 text-sm text-warning-foreground bg-warning/10 border border-warning/30 rounded-md",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
										"data-uid": "src/pages/AreaCount.tsx:153:17",
										"data-prohibitions": "[editContent]",
										className: "h-5 w-5 text-warning shrink-0 mt-0.5"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										"data-uid": "src/pages/AreaCount.tsx:154:17",
										"data-prohibitions": "[editContent]",
										children: [
											"Ainda restam ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
												"data-uid": "src/pages/AreaCount.tsx:155:32",
												"data-prohibitions": "[editContent]",
												children: [totalItems - countedItems, " produtos"]
											}),
											" sem contagem. Tem certeza que deseja finalizar agora?"
										]
									})]
								}),
								isComplete && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/pages/AreaCount.tsx:162:15",
									"data-prohibitions": "[]",
									className: "flex items-center justify-center gap-2 text-success p-2 animate-fade-in-up",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
										"data-uid": "src/pages/AreaCount.tsx:163:17",
										"data-prohibitions": "[editContent]",
										className: "h-5 w-5 animate-checkmark"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"data-uid": "src/pages/AreaCount.tsx:164:17",
										"data-prohibitions": "[]",
										className: "font-medium",
										children: "Todos os itens foram contados!"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
							"data-uid": "src/pages/AreaCount.tsx:169:11",
							"data-prohibitions": "[]",
							className: "flex-col sm:flex-row gap-2 sm:space-x-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								"data-uid": "src/pages/AreaCount.tsx:170:13",
								"data-prohibitions": "[]",
								variant: "outline",
								onClick: () => setIsConfirmOpen(false),
								className: "w-full sm:w-auto",
								children: "Voltar e Revisar"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								"data-uid": "src/pages/AreaCount.tsx:177:13",
								"data-prohibitions": "[]",
								onClick: handleFinish,
								className: "w-full sm:w-auto",
								children: "Confirmar e Salvar"
							})]
						})
					]
				})
			})
		]
	});
}
//#endregion
export { AreaCount as default };

//# sourceMappingURL=AreaCount-SZiqGltM.js.map