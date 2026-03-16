import { a as __toESM, n as require_react, t as require_jsx_runtime } from "./jsx-runtime-_UUm3Kvc.js";
import "./react-dom-D3howuSn.js";
import { t as createLucideIcon } from "./createLucideIcon-DsXWCZzV.js";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-BrtaZ2Wv.js";
import { n as Plus } from "./dist-BDFuLz2d.js";
import { t as ShieldAlert } from "./shield-alert-Bybd78Wr.js";
import { n as useAuthStore } from "./useAuthStore-Dda4ZR8N.js";
import { A as LoaderCircle, O as ShoppingCart, _ as Button, a as DialogContent, c as DialogHeader, i as Dialog, j as CircleCheck, l as DialogTitle, n as Label, r as Input, s as DialogFooter, t as useInventoryStore } from "./index-Dgd453Od.js";
import { a as CardHeader, n as CardContent, o as CardTitle, r as CardDescription, t as Card } from "./card-DwaUp1JS.js";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-ihLzuq-T.js";
var CloudUpload = createLucideIcon("cloud-upload", [
	["path", {
		d: "M12 13v8",
		key: "1l5pq0"
	}],
	["path", {
		d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",
		key: "1pljnt"
	}],
	["path", {
		d: "m8 17 4-4 4 4",
		key: "1quai1"
	}]
]);
//#endregion
//#region src/pages/Purchases.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var MOCK_INVOICE = [{
	id: "i1",
	name: "Coca-Cola (Lata)",
	qty: 48,
	price: 3.2
}, {
	id: "i2",
	name: "Óleo de Soja Especial 900ml",
	qty: 10,
	price: 8.9
}];
function Purchases() {
	const { user } = useAuthStore();
	const { products, supplierMappings, registerPurchase, addProduct, subAreas } = useInventoryStore();
	const [step, setStep] = (0, import_react.useState)("upload");
	const [mappings, setMappings] = (0, import_react.useState)({});
	const [destArea, setDestArea] = (0, import_react.useState)("");
	const [newProdId, setNewProdId] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (step === "match") {
			const initial = {};
			MOCK_INVOICE.forEach((item) => {
				if (supplierMappings[item.name]) initial[item.id] = supplierMappings[item.name];
				else {
					const exact = products.find((p) => p.name.toLowerCase() === item.name.toLowerCase());
					if (exact) initial[item.id] = exact.id;
				}
			});
			setMappings(initial);
			if (subAreas.length > 0) setDestArea(subAreas[0].id);
		}
	}, [
		step,
		supplierMappings,
		products,
		subAreas
	]);
	if (!(user?.role === "gestor" || user?.role === "lider")) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/Purchases.tsx:64:7",
		"data-prohibitions": "[]",
		className: "flex flex-col items-center justify-center py-20 text-center space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, {
				"data-uid": "src/pages/Purchases.tsx:65:9",
				"data-prohibitions": "[editContent]",
				className: "h-16 w-16 text-destructive"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				"data-uid": "src/pages/Purchases.tsx:66:9",
				"data-prohibitions": "[]",
				className: "text-2xl font-bold",
				children: "Acesso Restrito"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				"data-uid": "src/pages/Purchases.tsx:67:9",
				"data-prohibitions": "[]",
				className: "text-muted-foreground",
				children: "O registro de compras é restrito à gestão."
			})
		]
	});
	const handleUpload = () => {
		setStep("process");
		setTimeout(() => setStep("match"), 1500);
	};
	const handleConfirm = () => {
		registerPurchase(MOCK_INVOICE.map((item) => ({
			supplierName: item.name,
			productId: mappings[item.id],
			quantity: item.qty,
			unitPrice: item.price
		})).filter((i) => i.productId), destArea);
		setStep("done");
	};
	const handleNewProd = (e) => {
		e.preventDefault();
		const fd = new FormData(e.currentTarget);
		const item = MOCK_INVOICE.find((i) => i.id === newProdId);
		const id = addProduct({
			name: fd.get("name"),
			unit: fd.get("unit"),
			minStock: Number(fd.get("minStock")),
			price: item.price,
			compoeCMV: true,
			categoryId: "c1",
			unitId: user?.unitId || "u1",
			imageUrl: "https://img.usecurling.com/p/200/200?q=box",
			avgStock: 0,
			initialStock: 0
		});
		setMappings((p) => ({
			...p,
			[newProdId]: id
		}));
		setNewProdId(null);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/Purchases.tsx:110:5",
		"data-prohibitions": "[editContent]",
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/pages/Purchases.tsx:111:7",
				"data-prohibitions": "[]",
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, {
					"data-uid": "src/pages/Purchases.tsx:112:9",
					"data-prohibitions": "[editContent]",
					className: "h-6 w-6 text-primary"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-uid": "src/pages/Purchases.tsx:113:9",
					"data-prohibitions": "[]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						"data-uid": "src/pages/Purchases.tsx:114:11",
						"data-prohibitions": "[]",
						className: "text-2xl font-bold tracking-tight",
						children: "Estoque Cena - Compras"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						"data-uid": "src/pages/Purchases.tsx:115:11",
						"data-prohibitions": "[]",
						className: "text-sm sm:text-base text-muted-foreground",
						children: "Importe notas fiscais para atualizar o estoque e CMV automaticamente."
					})]
				})]
			}),
			step === "upload" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				"data-uid": "src/pages/Purchases.tsx:122:9",
				"data-prohibitions": "[]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
					"data-uid": "src/pages/Purchases.tsx:123:11",
					"data-prohibitions": "[]",
					className: "pt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-uid": "src/pages/Purchases.tsx:124:13",
						"data-prohibitions": "[]",
						onClick: handleUpload,
						className: "border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 hover:bg-primary/5 rounded-xl p-8 sm:p-12 flex flex-col items-center justify-center text-center cursor-pointer transition-colors",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudUpload, {
								"data-uid": "src/pages/Purchases.tsx:128:15",
								"data-prohibitions": "[editContent]",
								className: "h-12 w-12 text-muted-foreground mb-4"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								"data-uid": "src/pages/Purchases.tsx:129:15",
								"data-prohibitions": "[]",
								className: "text-lg font-semibold mb-1",
								children: "Toque ou arraste sua Nota Fiscal"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								"data-uid": "src/pages/Purchases.tsx:130:15",
								"data-prohibitions": "[]",
								className: "text-sm text-muted-foreground mb-6",
								children: "Suporta arquivos PDF, JPG (Fotos) e PNG"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								"data-uid": "src/pages/Purchases.tsx:133:15",
								"data-prohibitions": "[]",
								children: "Selecionar Arquivo"
							})
						]
					})
				})
			}),
			step === "process" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				"data-uid": "src/pages/Purchases.tsx:140:9",
				"data-prohibitions": "[]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					"data-uid": "src/pages/Purchases.tsx:141:11",
					"data-prohibitions": "[]",
					className: "py-20 flex flex-col items-center justify-center space-y-4 text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
						"data-uid": "src/pages/Purchases.tsx:142:13",
						"data-prohibitions": "[editContent]",
						className: "h-10 w-10 text-primary animate-spin"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						"data-uid": "src/pages/Purchases.tsx:143:13",
						"data-prohibitions": "[]",
						className: "font-medium text-lg",
						children: "Lendo documento e extraindo itens..."
					})]
				})
			}),
			step === "match" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				"data-uid": "src/pages/Purchases.tsx:149:9",
				"data-prohibitions": "[editContent]",
				className: "animate-fade-in-up",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					"data-uid": "src/pages/Purchases.tsx:150:11",
					"data-prohibitions": "[]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						"data-uid": "src/pages/Purchases.tsx:151:13",
						"data-prohibitions": "[]",
						children: "Conciliação de Itens (\"De-Para\")"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
						"data-uid": "src/pages/Purchases.tsx:152:13",
						"data-prohibitions": "[]",
						children: "Revise os itens extraídos e vincule-os aos produtos do sistema Estoque Cena."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					"data-uid": "src/pages/Purchases.tsx:156:11",
					"data-prohibitions": "[editContent]",
					className: "space-y-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"data-uid": "src/pages/Purchases.tsx:158:13",
							"data-prohibitions": "[editContent]",
							className: "hidden md:block rounded-md border bg-card overflow-hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
								"data-uid": "src/pages/Purchases.tsx:159:15",
								"data-prohibitions": "[editContent]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, {
									"data-uid": "src/pages/Purchases.tsx:160:17",
									"data-prohibitions": "[]",
									className: "bg-muted/50",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
										"data-uid": "src/pages/Purchases.tsx:161:19",
										"data-prohibitions": "[]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
												"data-uid": "src/pages/Purchases.tsx:162:21",
												"data-prohibitions": "[]",
												className: "whitespace-nowrap",
												children: "Produto na Nota"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
												"data-uid": "src/pages/Purchases.tsx:163:21",
												"data-prohibitions": "[]",
												className: "text-center whitespace-nowrap",
												children: "Qtd"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
												"data-uid": "src/pages/Purchases.tsx:164:21",
												"data-prohibitions": "[]",
												className: "text-right whitespace-nowrap",
												children: "Preço Un."
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
												"data-uid": "src/pages/Purchases.tsx:165:21",
												"data-prohibitions": "[]",
												className: "whitespace-nowrap",
												children: "Produto no Estoque Cena"
											})
										]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, {
									"data-uid": "src/pages/Purchases.tsx:168:17",
									"data-prohibitions": "[editContent]",
									children: MOCK_INVOICE.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
										"data-uid": "src/pages/Purchases.tsx:170:21",
										"data-prohibitions": "[editContent]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												"data-uid": "src/pages/Purchases.tsx:171:23",
												"data-prohibitions": "[editContent]",
												className: "font-medium whitespace-nowrap",
												children: item.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												"data-uid": "src/pages/Purchases.tsx:172:23",
												"data-prohibitions": "[editContent]",
												className: "text-center whitespace-nowrap",
												children: item.qty
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
												"data-uid": "src/pages/Purchases.tsx:173:23",
												"data-prohibitions": "[editContent]",
												className: "text-right whitespace-nowrap",
												children: ["R$ ", item.price.toFixed(2)]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
												"data-uid": "src/pages/Purchases.tsx:176:23",
												"data-prohibitions": "[editContent]",
												className: "whitespace-nowrap",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													"data-uid": "src/pages/Purchases.tsx:177:25",
													"data-prohibitions": "[editContent]",
													className: "flex gap-2 items-center min-w-[220px]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
														"data-uid": "src/pages/Purchases.tsx:178:27",
														"data-prohibitions": "[editContent]",
														value: mappings[item.id] || "",
														onValueChange: (v) => setMappings((p) => ({
															...p,
															[item.id]: v
														})),
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
															"data-uid": "src/pages/Purchases.tsx:182:29",
															"data-prohibitions": "[]",
															className: "w-full",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
																"data-uid": "src/pages/Purchases.tsx:183:31",
																"data-prohibitions": "[editContent]",
																placeholder: "Selecione um produto..."
															})
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
															"data-uid": "src/pages/Purchases.tsx:185:29",
															"data-prohibitions": "[editContent]",
															children: products.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
																"data-uid": "src/pages/Purchases.tsx:187:33",
																"data-prohibitions": "[editContent]",
																value: p.id,
																children: p.name
															}, p.id))
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														"data-uid": "src/pages/Purchases.tsx:193:27",
														"data-prohibitions": "[]",
														variant: "outline",
														size: "icon",
														onClick: () => setNewProdId(item.id),
														className: "shrink-0",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
															"data-uid": "src/pages/Purchases.tsx:199:29",
															"data-prohibitions": "[editContent]",
															className: "h-4 w-4"
														})
													})]
												})
											})
										]
									}, item.id))
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"data-uid": "src/pages/Purchases.tsx:210:13",
							"data-prohibitions": "[editContent]",
							className: "grid grid-cols-1 gap-4 md:hidden",
							children: MOCK_INVOICE.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/Purchases.tsx:212:17",
								"data-prohibitions": "[editContent]",
								className: "p-4 border rounded-lg bg-card space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-uid": "src/pages/Purchases.tsx:213:19",
										"data-prohibitions": "[editContent]",
										className: "flex justify-between items-start gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"data-uid": "src/pages/Purchases.tsx:214:21",
											"data-prohibitions": "[editContent]",
											className: "font-medium text-sm",
											children: item.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											"data-uid": "src/pages/Purchases.tsx:215:21",
											"data-prohibitions": "[editContent]",
											className: "font-semibold whitespace-nowrap text-sm",
											children: ["R$ ", item.price.toFixed(2)]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-uid": "src/pages/Purchases.tsx:219:19",
										"data-prohibitions": "[editContent]",
										className: "text-sm text-muted-foreground",
										children: ["Qtd: ", item.qty]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-uid": "src/pages/Purchases.tsx:220:19",
										"data-prohibitions": "[editContent]",
										className: "space-y-2 pt-2 border-t",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											"data-uid": "src/pages/Purchases.tsx:221:21",
											"data-prohibitions": "[]",
											className: "text-xs",
											children: "Produto Correspondente"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/pages/Purchases.tsx:222:21",
											"data-prohibitions": "[editContent]",
											className: "flex gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												"data-uid": "src/pages/Purchases.tsx:223:23",
												"data-prohibitions": "[editContent]",
												value: mappings[item.id] || "",
												onValueChange: (v) => setMappings((p) => ({
													...p,
													[item.id]: v
												})),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
													"data-uid": "src/pages/Purchases.tsx:227:25",
													"data-prohibitions": "[]",
													className: "w-full",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
														"data-uid": "src/pages/Purchases.tsx:228:27",
														"data-prohibitions": "[editContent]",
														placeholder: "Selecione..."
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
													"data-uid": "src/pages/Purchases.tsx:230:25",
													"data-prohibitions": "[editContent]",
													children: products.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														"data-uid": "src/pages/Purchases.tsx:232:29",
														"data-prohibitions": "[editContent]",
														value: p.id,
														children: p.name
													}, p.id))
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												"data-uid": "src/pages/Purchases.tsx:238:23",
												"data-prohibitions": "[]",
												variant: "outline",
												size: "icon",
												onClick: () => setNewProdId(item.id),
												className: "shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
													"data-uid": "src/pages/Purchases.tsx:244:25",
													"data-prohibitions": "[editContent]",
													className: "h-4 w-4"
												})
											})]
										})]
									})
								]
							}, item.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-uid": "src/pages/Purchases.tsx:252:13",
							"data-prohibitions": "[editContent]",
							className: "flex flex-col sm:flex-row justify-between items-end gap-4 border-t pt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/Purchases.tsx:253:15",
								"data-prohibitions": "[editContent]",
								className: "w-full sm:w-72 space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									"data-uid": "src/pages/Purchases.tsx:254:17",
									"data-prohibitions": "[]",
									children: "Sub-área de Destino do Estoque"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									"data-uid": "src/pages/Purchases.tsx:255:17",
									"data-prohibitions": "[editContent]",
									value: destArea,
									onValueChange: setDestArea,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										"data-uid": "src/pages/Purchases.tsx:256:19",
										"data-prohibitions": "[]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
											"data-uid": "src/pages/Purchases.tsx:257:21",
											"data-prohibitions": "[editContent]"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
										"data-uid": "src/pages/Purchases.tsx:259:19",
										"data-prohibitions": "[editContent]",
										children: subAreas.map((sa) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											"data-uid": "src/pages/Purchases.tsx:261:23",
											"data-prohibitions": "[editContent]",
											value: sa.id,
											children: sa.name
										}, sa.id))
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								"data-uid": "src/pages/Purchases.tsx:268:15",
								"data-prohibitions": "[]",
								size: "lg",
								className: "w-full sm:w-auto",
								onClick: handleConfirm,
								disabled: !destArea || Object.keys(mappings).length !== MOCK_INVOICE.length,
								children: "Confirmar Entrada"
							})]
						})
					]
				})]
			}),
			step === "done" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				"data-uid": "src/pages/Purchases.tsx:282:9",
				"data-prohibitions": "[]",
				className: "animate-fade-in-up border-success bg-success/5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					"data-uid": "src/pages/Purchases.tsx:283:11",
					"data-prohibitions": "[]",
					className: "py-16 flex flex-col items-center justify-center space-y-4 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
							"data-uid": "src/pages/Purchases.tsx:284:13",
							"data-prohibitions": "[editContent]",
							className: "h-16 w-16 text-success animate-checkmark"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							"data-uid": "src/pages/Purchases.tsx:285:13",
							"data-prohibitions": "[]",
							className: "text-2xl font-bold text-success-foreground",
							children: "Entrada Registrada!"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							"data-uid": "src/pages/Purchases.tsx:286:13",
							"data-prohibitions": "[]",
							className: "text-muted-foreground max-w-md",
							children: "O Estoque Atual e o custo unitário (CMV) dos produtos foram atualizados com sucesso."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							"data-uid": "src/pages/Purchases.tsx:289:13",
							"data-prohibitions": "[]",
							className: "mt-4",
							onClick: () => setStep("upload"),
							children: "Nova Importação"
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				"data-uid": "src/pages/Purchases.tsx:296:7",
				"data-prohibitions": "[]",
				open: !!newProdId,
				onOpenChange: (o) => !o && setNewProdId(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					"data-uid": "src/pages/Purchases.tsx:297:9",
					"data-prohibitions": "[]",
					className: "w-[95vw] sm:w-full",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, {
						"data-uid": "src/pages/Purchases.tsx:298:11",
						"data-prohibitions": "[]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
							"data-uid": "src/pages/Purchases.tsx:299:13",
							"data-prohibitions": "[]",
							children: "Cadastrar Novo Produto"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						"data-uid": "src/pages/Purchases.tsx:301:11",
						"data-prohibitions": "[]",
						onSubmit: handleNewProd,
						className: "space-y-4 py-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/Purchases.tsx:302:13",
								"data-prohibitions": "[]",
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									"data-uid": "src/pages/Purchases.tsx:303:15",
									"data-prohibitions": "[]",
									children: "Nome do Produto"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									"data-uid": "src/pages/Purchases.tsx:304:15",
									"data-prohibitions": "[editContent]",
									name: "name",
									defaultValue: newProdId ? MOCK_INVOICE.find((i) => i.id === newProdId)?.name : "",
									required: true
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/Purchases.tsx:310:13",
								"data-prohibitions": "[]",
								className: "grid grid-cols-2 gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/pages/Purchases.tsx:311:15",
									"data-prohibitions": "[]",
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										"data-uid": "src/pages/Purchases.tsx:312:17",
										"data-prohibitions": "[]",
										children: "Unidade de Medida"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										"data-uid": "src/pages/Purchases.tsx:313:17",
										"data-prohibitions": "[]",
										name: "unit",
										className: "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												"data-uid": "src/pages/Purchases.tsx:317:19",
												"data-prohibitions": "[]",
												value: "Unidade",
												children: "Unidade"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												"data-uid": "src/pages/Purchases.tsx:318:19",
												"data-prohibitions": "[]",
												value: "Litro",
												children: "Litro"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												"data-uid": "src/pages/Purchases.tsx:319:19",
												"data-prohibitions": "[]",
												value: "Kg",
												children: "Kg"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												"data-uid": "src/pages/Purchases.tsx:320:19",
												"data-prohibitions": "[]",
												value: "Pacote/Pote",
												children: "Pacote/Pote"
											})
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/pages/Purchases.tsx:323:15",
									"data-prohibitions": "[]",
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										"data-uid": "src/pages/Purchases.tsx:324:17",
										"data-prohibitions": "[]",
										children: "Estoque Mínimo"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										"data-uid": "src/pages/Purchases.tsx:325:17",
										"data-prohibitions": "[editContent]",
										name: "minStock",
										type: "number",
										defaultValue: "10",
										required: true
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogFooter, {
								"data-uid": "src/pages/Purchases.tsx:328:13",
								"data-prohibitions": "[]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									"data-uid": "src/pages/Purchases.tsx:329:15",
									"data-prohibitions": "[]",
									type: "submit",
									className: "w-full sm:w-auto",
									children: "Salvar e Selecionar"
								})
							})
						]
					})]
				})
			})
		]
	});
}
//#endregion
export { Purchases as default };

//# sourceMappingURL=Purchases-CjAybVaF.js.map