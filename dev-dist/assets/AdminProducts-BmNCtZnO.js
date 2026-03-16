import { a as __toESM, n as require_react, t as require_jsx_runtime } from "./jsx-runtime-_UUm3Kvc.js";
import "./react-dom-D3howuSn.js";
import { t as createLucideIcon } from "./createLucideIcon-DsXWCZzV.js";
import { n as Pencil, t as Trash2 } from "./trash-2-C7FJVK5F.js";
import { n as Plus } from "./dist-BDFuLz2d.js";
import { t as ShieldAlert } from "./shield-alert-Bybd78Wr.js";
import { n as useAuthStore } from "./useAuthStore-Dda4ZR8N.js";
import { A as LoaderCircle, D as useToast, _ as Button, a as DialogContent, c as DialogHeader, i as Dialog, l as DialogTitle, n as Label, r as Input, s as DialogFooter, t as useInventoryStore } from "./index-Dgd453Od.js";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-ihLzuq-T.js";
import { t as Switch } from "./switch-BliA1iqY.js";
import { t as Badge } from "./badge-BnYKc3pv.js";
var Upload = createLucideIcon("upload", [
	["path", {
		d: "M12 3v12",
		key: "1x0j5s"
	}],
	["path", {
		d: "m17 8-5-5-5 5",
		key: "7q97r8"
	}],
	["path", {
		d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
		key: "ih7n3h"
	}]
]);
//#endregion
//#region src/components/admin/AdminProducts.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function AdminProducts() {
	const { user } = useAuthStore();
	const { products, updateProduct, addProduct, deleteProduct, importExcelProducts } = useInventoryStore();
	const { toast } = useToast();
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [isAdding, setIsAdding] = (0, import_react.useState)(false);
	const [isImporting, setIsImporting] = (0, import_react.useState)(false);
	const fileInputRef = (0, import_react.useRef)(null);
	const isGestor = user?.role === "gestor";
	const isLider = user?.role === "lider";
	const handleImport = async (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		if (!file.name.toLowerCase().endsWith(".xlsx")) {
			toast({
				title: "Formato Inválido",
				description: "Por favor, selecione um arquivo de planilha Excel (.xlsx) válido.",
				variant: "destructive"
			});
			if (fileInputRef.current) fileInputRef.current.value = "";
			return;
		}
		setIsImporting(true);
		const result = await importExcelProducts(file, user?.unitId || "u1");
		setIsImporting(false);
		if (result.success) toast({
			title: "Importação Concluída",
			description: result.message
		});
		else toast({
			title: "Erro na Importação",
			description: result.message,
			variant: "destructive"
		});
		if (fileInputRef.current) fileInputRef.current.value = "";
	};
	const handleSave = (e) => {
		e.preventDefault();
		const formData = new FormData(e.currentTarget);
		const name = formData.get("name");
		const price = parseFloat(formData.get("price"));
		const minStock = parseInt(formData.get("minStock"), 10);
		const compoeCMV = formData.get("compoeCMV") === "on";
		const unit = formData.get("unit");
		if (editing) {
			updateProduct(editing.id, {
				name,
				price,
				minStock,
				compoeCMV,
				unit
			});
			setEditing(null);
		} else {
			addProduct({
				name,
				price,
				minStock,
				compoeCMV,
				unit,
				unitId: user?.unitId || "u1",
				categoryId: "c1",
				imageUrl: `https://img.usecurling.com/p/200/200?q=${encodeURIComponent(name.split(" ")[0] || "box")}`,
				avgStock: 0,
				initialStock: 0
			});
			setIsAdding(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/components/admin/AdminProducts.tsx:99:5",
		"data-prohibitions": "[editContent]",
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/components/admin/AdminProducts.tsx:100:7",
				"data-prohibitions": "[editContent]",
				className: "flex flex-col sm:flex-row gap-2 justify-between items-start sm:items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-uid": "src/components/admin/AdminProducts.tsx:101:9",
					"data-prohibitions": "[editContent]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						"data-uid": "src/components/admin/AdminProducts.tsx:102:11",
						"data-prohibitions": "[]",
						className: "text-lg font-medium",
						children: "Gestão de Produtos"
					}), !isGestor && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						"data-uid": "src/components/admin/AdminProducts.tsx:104:13",
						"data-prohibitions": "[]",
						className: "text-xs text-muted-foreground",
						children: "Como líder, você pode editar apenas os preços dos produtos."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"data-uid": "src/components/admin/AdminProducts.tsx:109:9",
					"data-prohibitions": "[editContent]",
					className: "flex gap-2 w-full sm:w-auto",
					children: isGestor && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						"data-uid": "src/components/admin/AdminProducts.tsx:112:15",
						"data-prohibitions": "[]",
						onClick: () => setIsAdding(true),
						className: "flex-1 sm:flex-none",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
							"data-uid": "src/components/admin/AdminProducts.tsx:113:17",
							"data-prohibitions": "[editContent]",
							className: "h-4 w-4 mr-2"
						}), " Novo Produto"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-uid": "src/components/admin/AdminProducts.tsx:115:15",
						"data-prohibitions": "[editContent]",
						className: "relative flex-1 sm:flex-none",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							"data-uid": "src/components/admin/AdminProducts.tsx:116:17",
							"data-prohibitions": "[editContent]",
							type: "file",
							accept: ".xlsx, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
							ref: fileInputRef,
							onChange: handleImport,
							className: "hidden"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							"data-uid": "src/components/admin/AdminProducts.tsx:123:17",
							"data-prohibitions": "[editContent]",
							variant: "outline",
							onClick: () => fileInputRef.current?.click(),
							className: "w-full",
							disabled: isImporting,
							children: [isImporting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
								"data-uid": "src/components/admin/AdminProducts.tsx:130:21",
								"data-prohibitions": "[editContent]",
								className: "h-4 w-4 mr-2 animate-spin"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {
								"data-uid": "src/components/admin/AdminProducts.tsx:132:21",
								"data-prohibitions": "[editContent]",
								className: "h-4 w-4 mr-2"
							}), isImporting ? "Importando..." : "Importar XLSX"]
						})]
					})] })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-uid": "src/components/admin/AdminProducts.tsx:142:7",
				"data-prohibitions": "[editContent]",
				className: "rounded-md border bg-card overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
					"data-uid": "src/components/admin/AdminProducts.tsx:143:9",
					"data-prohibitions": "[editContent]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, {
						"data-uid": "src/components/admin/AdminProducts.tsx:144:11",
						"data-prohibitions": "[]",
						className: "bg-muted/50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
							"data-uid": "src/components/admin/AdminProducts.tsx:145:13",
							"data-prohibitions": "[]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									"data-uid": "src/components/admin/AdminProducts.tsx:146:15",
									"data-prohibitions": "[]",
									className: "whitespace-nowrap",
									children: "Produto"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									"data-uid": "src/components/admin/AdminProducts.tsx:147:15",
									"data-prohibitions": "[]",
									className: "whitespace-nowrap",
									children: "Unidade"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									"data-uid": "src/components/admin/AdminProducts.tsx:148:15",
									"data-prohibitions": "[]",
									className: "whitespace-nowrap",
									children: "Estoque Mínimo"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									"data-uid": "src/components/admin/AdminProducts.tsx:149:15",
									"data-prohibitions": "[]",
									className: "whitespace-nowrap",
									children: "Custo Unitário"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									"data-uid": "src/components/admin/AdminProducts.tsx:150:15",
									"data-prohibitions": "[]",
									className: "whitespace-nowrap",
									children: "Compõe CMV"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									"data-uid": "src/components/admin/AdminProducts.tsx:151:15",
									"data-prohibitions": "[]",
									className: "text-right whitespace-nowrap",
									children: "Ação"
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, {
						"data-uid": "src/components/admin/AdminProducts.tsx:154:11",
						"data-prohibitions": "[editContent]",
						children: products.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
							"data-uid": "src/components/admin/AdminProducts.tsx:156:15",
							"data-prohibitions": "[editContent]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									"data-uid": "src/components/admin/AdminProducts.tsx:157:17",
									"data-prohibitions": "[editContent]",
									className: "font-medium whitespace-nowrap",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-uid": "src/components/admin/AdminProducts.tsx:158:19",
										"data-prohibitions": "[editContent]",
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											"data-uid": "src/components/admin/AdminProducts.tsx:159:21",
											"data-prohibitions": "[editContent]",
											src: product.imageUrl,
											alt: "",
											className: "h-8 w-8 rounded-sm object-cover"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"data-uid": "src/components/admin/AdminProducts.tsx:164:21",
											"data-prohibitions": "[editContent]",
											className: "truncate max-w-[150px] sm:max-w-[200px]",
											children: product.name
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									"data-uid": "src/components/admin/AdminProducts.tsx:167:17",
									"data-prohibitions": "[editContent]",
									className: "whitespace-nowrap",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										"data-uid": "src/components/admin/AdminProducts.tsx:168:19",
										"data-prohibitions": "[editContent]",
										variant: "outline",
										children: product.unit
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									"data-uid": "src/components/admin/AdminProducts.tsx:170:17",
									"data-prohibitions": "[editContent]",
									className: "whitespace-nowrap",
									children: product.minStock
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
									"data-uid": "src/components/admin/AdminProducts.tsx:171:17",
									"data-prohibitions": "[editContent]",
									className: "whitespace-nowrap",
									children: ["R$ ", product.price.toFixed(2)]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									"data-uid": "src/components/admin/AdminProducts.tsx:172:17",
									"data-prohibitions": "[editContent]",
									className: "whitespace-nowrap",
									children: product.compoeCMV ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										"data-uid": "src/components/admin/AdminProducts.tsx:174:21",
										"data-prohibitions": "[]",
										className: "bg-success text-success-foreground",
										children: "Sim"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										"data-uid": "src/components/admin/AdminProducts.tsx:176:21",
										"data-prohibitions": "[]",
										variant: "secondary",
										children: "Não"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									"data-uid": "src/components/admin/AdminProducts.tsx:179:17",
									"data-prohibitions": "[editContent]",
									className: "text-right whitespace-nowrap",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-uid": "src/components/admin/AdminProducts.tsx:180:19",
										"data-prohibitions": "[editContent]",
										className: "flex justify-end gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											"data-uid": "src/components/admin/AdminProducts.tsx:181:21",
											"data-prohibitions": "[]",
											variant: "ghost",
											size: "icon",
											onClick: () => setEditing(product),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {
												"data-uid": "src/components/admin/AdminProducts.tsx:182:23",
												"data-prohibitions": "[editContent]",
												className: "h-4 w-4"
											})
										}), isGestor && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											"data-uid": "src/components/admin/AdminProducts.tsx:185:23",
											"data-prohibitions": "[]",
											variant: "ghost",
											size: "icon",
											className: "text-destructive",
											onClick: () => deleteProduct(product.id),
											title: "Excluir",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
												"data-uid": "src/components/admin/AdminProducts.tsx:192:25",
												"data-prohibitions": "[editContent]",
												className: "h-4 w-4"
											})
										})]
									})
								})
							]
						}, product.id))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				"data-uid": "src/components/admin/AdminProducts.tsx:203:7",
				"data-prohibitions": "[editContent]",
				open: !!editing || isAdding,
				onOpenChange: (open) => {
					if (!open) {
						setEditing(null);
						setIsAdding(false);
					}
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					"data-uid": "src/components/admin/AdminProducts.tsx:212:9",
					"data-prohibitions": "[editContent]",
					className: "w-[95vw] sm:w-full",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, {
						"data-uid": "src/components/admin/AdminProducts.tsx:213:11",
						"data-prohibitions": "[editContent]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
							"data-uid": "src/components/admin/AdminProducts.tsx:214:13",
							"data-prohibitions": "[editContent]",
							children: editing ? "Editar Produto" : "Adicionar Novo Produto"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						"data-uid": "src/components/admin/AdminProducts.tsx:216:11",
						"data-prohibitions": "[editContent]",
						onSubmit: handleSave,
						className: "space-y-4 py-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/components/admin/AdminProducts.tsx:217:13",
								"data-prohibitions": "[]",
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									"data-uid": "src/components/admin/AdminProducts.tsx:218:15",
									"data-prohibitions": "[]",
									htmlFor: "name",
									children: "Nome do Produto"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									"data-uid": "src/components/admin/AdminProducts.tsx:219:15",
									"data-prohibitions": "[editContent]",
									type: "text",
									id: "name",
									name: "name",
									defaultValue: editing?.name,
									required: true,
									disabled: editing && !isGestor
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/components/admin/AdminProducts.tsx:228:13",
								"data-prohibitions": "[]",
								className: "grid grid-cols-2 gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/components/admin/AdminProducts.tsx:229:15",
									"data-prohibitions": "[]",
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										"data-uid": "src/components/admin/AdminProducts.tsx:230:17",
										"data-prohibitions": "[]",
										htmlFor: "price",
										children: "Custo Unitário (R$)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										"data-uid": "src/components/admin/AdminProducts.tsx:231:17",
										"data-prohibitions": "[editContent]",
										type: "number",
										step: "0.01",
										id: "price",
										name: "price",
										defaultValue: editing?.price,
										required: true,
										disabled: editing && !isGestor && !isLider
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/components/admin/AdminProducts.tsx:241:15",
									"data-prohibitions": "[]",
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										"data-uid": "src/components/admin/AdminProducts.tsx:242:17",
										"data-prohibitions": "[]",
										htmlFor: "unit",
										children: "Unidade de Medida"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										"data-uid": "src/components/admin/AdminProducts.tsx:243:17",
										"data-prohibitions": "[]",
										id: "unit",
										name: "unit",
										defaultValue: editing?.unit || "Unidade",
										disabled: editing && !isGestor,
										className: "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												"data-uid": "src/components/admin/AdminProducts.tsx:250:19",
												"data-prohibitions": "[]",
												value: "Unidade",
												children: "Unidade"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												"data-uid": "src/components/admin/AdminProducts.tsx:251:19",
												"data-prohibitions": "[]",
												value: "Litro",
												children: "Litro"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												"data-uid": "src/components/admin/AdminProducts.tsx:252:19",
												"data-prohibitions": "[]",
												value: "Kg",
												children: "Kg"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												"data-uid": "src/components/admin/AdminProducts.tsx:253:19",
												"data-prohibitions": "[]",
												value: "Pacote/Pote",
												children: "Pacote/Pote"
											})
										]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/components/admin/AdminProducts.tsx:257:13",
								"data-prohibitions": "[]",
								className: "grid grid-cols-2 gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/components/admin/AdminProducts.tsx:258:15",
									"data-prohibitions": "[]",
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										"data-uid": "src/components/admin/AdminProducts.tsx:259:17",
										"data-prohibitions": "[]",
										htmlFor: "minStock",
										children: "Estoque Mínimo"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										"data-uid": "src/components/admin/AdminProducts.tsx:260:17",
										"data-prohibitions": "[editContent]",
										type: "number",
										id: "minStock",
										name: "minStock",
										defaultValue: editing?.minStock,
										disabled: editing && !isGestor,
										required: true
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/components/admin/AdminProducts.tsx:269:15",
									"data-prohibitions": "[]",
									className: "flex items-center space-x-2 pt-8",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
										"data-uid": "src/components/admin/AdminProducts.tsx:270:17",
										"data-prohibitions": "[editContent]",
										id: "compoeCMV",
										name: "compoeCMV",
										defaultChecked: editing ? editing.compoeCMV : true,
										disabled: editing && !isGestor
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										"data-uid": "src/components/admin/AdminProducts.tsx:276:17",
										"data-prohibitions": "[]",
										htmlFor: "compoeCMV",
										children: "Compõe CMV"
									})]
								})]
							}),
							!isGestor && editing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/components/admin/AdminProducts.tsx:280:15",
								"data-prohibitions": "[]",
								className: "text-xs text-muted-foreground flex items-center gap-1 bg-muted/50 p-2 rounded",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, {
									"data-uid": "src/components/admin/AdminProducts.tsx:281:17",
									"data-prohibitions": "[editContent]",
									className: "h-3 w-3"
								}), " Como Líder, você pode alterar apenas o custo do produto."]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
								"data-uid": "src/components/admin/AdminProducts.tsx:285:13",
								"data-prohibitions": "[]",
								className: "pt-4 flex-col sm:flex-row gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									"data-uid": "src/components/admin/AdminProducts.tsx:286:15",
									"data-prohibitions": "[]",
									type: "button",
									variant: "outline",
									className: "w-full sm:w-auto",
									onClick: () => {
										setEditing(null);
										setIsAdding(false);
									},
									children: "Cancelar"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									"data-uid": "src/components/admin/AdminProducts.tsx:297:15",
									"data-prohibitions": "[]",
									type: "submit",
									className: "w-full sm:w-auto",
									children: "Salvar Produto"
								})]
							})
						]
					})]
				})
			})
		]
	});
}
//#endregion
export { AdminProducts as default };

//# sourceMappingURL=AdminProducts-BmNCtZnO.js.map