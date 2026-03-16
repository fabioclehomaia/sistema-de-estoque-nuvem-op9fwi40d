import { a as __toESM, n as require_react, t as require_jsx_runtime } from "./jsx-runtime-_UUm3Kvc.js";
import "./react-dom-D3howuSn.js";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-DbygWaiA.js";
import { t as Mail } from "./mail-CmC_AEDD.js";
import { t as Pencil } from "./pencil-CGinAqGO.js";
import { n as Plus, t as usePrevious } from "./dist-BDFuLz2d.js";
import { d as createContextScope, f as composeEventHandlers, n as useControllableState, o as Primitive, r as Presence } from "./dist-D_Ezqok-.js";
import { n as useComposedRefs } from "./dist-DTRRvlta.js";
import { c as cn, n as useAuthStore } from "./useAuthStore-BnSsO7p6.js";
import { F as Check, O as useToast, _ as Button, a as DialogContent, c as DialogHeader, i as Dialog, k as Trash2, l as DialogTitle, n as Label, r as Input, s as DialogFooter, t as useInventoryStore, w as useSize } from "./index-DZPeaJB5.js";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-CYnCaoWF.js";
import { t as Badge } from "./badge-6A6jmhGH.js";
//#region ../../cache/modules/sistema-de-estoque-nuvem-3ca7e/node_modules/.pnpm/@radix-ui+react-checkbox@1.3.3_@types+react-dom@19.2.3_@types+react@19.2.14__@types+rea_a9bfe74df417688e01ae6068318bf0dd/node_modules/@radix-ui/react-checkbox/dist/index.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var CHECKBOX_NAME = "Checkbox";
var [createCheckboxContext, createCheckboxScope] = createContextScope(CHECKBOX_NAME);
var [CheckboxProviderImpl, useCheckboxContext] = createCheckboxContext(CHECKBOX_NAME);
function CheckboxProvider(props) {
	const { __scopeCheckbox, checked: checkedProp, children, defaultChecked, disabled, form, name, onCheckedChange, required, value = "on", internal_do_not_use_render } = props;
	const [checked, setChecked] = useControllableState({
		prop: checkedProp,
		defaultProp: defaultChecked ?? false,
		onChange: onCheckedChange,
		caller: CHECKBOX_NAME
	});
	const [control, setControl] = import_react.useState(null);
	const [bubbleInput, setBubbleInput] = import_react.useState(null);
	const hasConsumerStoppedPropagationRef = import_react.useRef(false);
	const isFormControl = control ? !!form || !!control.closest("form") : true;
	const context = {
		checked,
		disabled,
		setChecked,
		control,
		setControl,
		name,
		form,
		value,
		hasConsumerStoppedPropagationRef,
		required,
		defaultChecked: isIndeterminate(defaultChecked) ? false : defaultChecked,
		isFormControl,
		bubbleInput,
		setBubbleInput
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckboxProviderImpl, {
		scope: __scopeCheckbox,
		...context,
		children: isFunction(internal_do_not_use_render) ? internal_do_not_use_render(context) : children
	});
}
var TRIGGER_NAME = "CheckboxTrigger";
var CheckboxTrigger = import_react.forwardRef(({ __scopeCheckbox, onKeyDown, onClick, ...checkboxProps }, forwardedRef) => {
	const { control, value, disabled, checked, required, setControl, setChecked, hasConsumerStoppedPropagationRef, isFormControl, bubbleInput } = useCheckboxContext(TRIGGER_NAME, __scopeCheckbox);
	const composedRefs = useComposedRefs(forwardedRef, setControl);
	const initialCheckedStateRef = import_react.useRef(checked);
	import_react.useEffect(() => {
		const form = control?.form;
		if (form) {
			const reset = () => setChecked(initialCheckedStateRef.current);
			form.addEventListener("reset", reset);
			return () => form.removeEventListener("reset", reset);
		}
	}, [control, setChecked]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.button, {
		type: "button",
		role: "checkbox",
		"aria-checked": isIndeterminate(checked) ? "mixed" : checked,
		"aria-required": required,
		"data-state": getState(checked),
		"data-disabled": disabled ? "" : void 0,
		disabled,
		value,
		...checkboxProps,
		ref: composedRefs,
		onKeyDown: composeEventHandlers(onKeyDown, (event) => {
			if (event.key === "Enter") event.preventDefault();
		}),
		onClick: composeEventHandlers(onClick, (event) => {
			setChecked((prevChecked) => isIndeterminate(prevChecked) ? true : !prevChecked);
			if (bubbleInput && isFormControl) {
				hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
				if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
			}
		})
	});
});
CheckboxTrigger.displayName = TRIGGER_NAME;
var Checkbox$1 = import_react.forwardRef((props, forwardedRef) => {
	const { __scopeCheckbox, name, checked, defaultChecked, required, disabled, value, onCheckedChange, form, ...checkboxProps } = props;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckboxProvider, {
		__scopeCheckbox,
		checked,
		defaultChecked,
		disabled,
		required,
		onCheckedChange,
		name,
		form,
		value,
		internal_do_not_use_render: ({ isFormControl }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckboxTrigger, {
			...checkboxProps,
			ref: forwardedRef,
			__scopeCheckbox
		}), isFormControl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckboxBubbleInput, { __scopeCheckbox })] })
	});
});
Checkbox$1.displayName = CHECKBOX_NAME;
var INDICATOR_NAME = "CheckboxIndicator";
var CheckboxIndicator = import_react.forwardRef((props, forwardedRef) => {
	const { __scopeCheckbox, forceMount, ...indicatorProps } = props;
	const context = useCheckboxContext(INDICATOR_NAME, __scopeCheckbox);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presence, {
		present: forceMount || isIndeterminate(context.checked) || context.checked === true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.span, {
			"data-state": getState(context.checked),
			"data-disabled": context.disabled ? "" : void 0,
			...indicatorProps,
			ref: forwardedRef,
			style: {
				pointerEvents: "none",
				...props.style
			}
		})
	});
});
CheckboxIndicator.displayName = INDICATOR_NAME;
var BUBBLE_INPUT_NAME = "CheckboxBubbleInput";
var CheckboxBubbleInput = import_react.forwardRef(({ __scopeCheckbox, ...props }, forwardedRef) => {
	const { control, hasConsumerStoppedPropagationRef, checked, defaultChecked, required, disabled, name, value, form, bubbleInput, setBubbleInput } = useCheckboxContext(BUBBLE_INPUT_NAME, __scopeCheckbox);
	const composedRefs = useComposedRefs(forwardedRef, setBubbleInput);
	const prevChecked = usePrevious(checked);
	const controlSize = useSize(control);
	import_react.useEffect(() => {
		const input = bubbleInput;
		if (!input) return;
		const inputProto = window.HTMLInputElement.prototype;
		const setChecked = Object.getOwnPropertyDescriptor(inputProto, "checked").set;
		const bubbles = !hasConsumerStoppedPropagationRef.current;
		if (prevChecked !== checked && setChecked) {
			const event = new Event("click", { bubbles });
			input.indeterminate = isIndeterminate(checked);
			setChecked.call(input, isIndeterminate(checked) ? false : checked);
			input.dispatchEvent(event);
		}
	}, [
		bubbleInput,
		prevChecked,
		checked,
		hasConsumerStoppedPropagationRef
	]);
	const defaultCheckedRef = import_react.useRef(isIndeterminate(checked) ? false : checked);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.input, {
		type: "checkbox",
		"aria-hidden": true,
		defaultChecked: defaultChecked ?? defaultCheckedRef.current,
		required,
		disabled,
		name,
		value,
		form,
		...props,
		tabIndex: -1,
		ref: composedRefs,
		style: {
			...props.style,
			...controlSize,
			position: "absolute",
			pointerEvents: "none",
			opacity: 0,
			margin: 0,
			transform: "translateX(-100%)"
		}
	});
});
CheckboxBubbleInput.displayName = BUBBLE_INPUT_NAME;
function isFunction(value) {
	return typeof value === "function";
}
function isIndeterminate(checked) {
	return checked === "indeterminate";
}
function getState(checked) {
	return isIndeterminate(checked) ? "indeterminate" : checked ? "checked" : "unchecked";
}
//#endregion
//#region src/components/ui/checkbox.tsx
var Checkbox = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox$1, {
	"data-uid": "src/components/ui/checkbox.tsx:12:3",
	"data-prohibitions": "[editContent]",
	ref,
	className: cn("peer h-4 w-4 shrink-0 rounded-sm border border-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckboxIndicator, {
		"data-uid": "src/components/ui/checkbox.tsx:20:5",
		"data-prohibitions": "[editContent]",
		className: cn("flex items-center justify-center text-current"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
			"data-uid": "src/components/ui/checkbox.tsx:21:7",
			"data-prohibitions": "[editContent]",
			className: "h-4 w-4"
		})
	})
}));
Checkbox.displayName = Checkbox$1.displayName;
//#endregion
//#region src/components/admin/AdminUsers.tsx
function AdminUsers() {
	const { users, addUser, updateUser, deleteUser, user: currentUser } = useAuthStore();
	const { areas } = useInventoryStore();
	const { toast } = useToast();
	const [formData, setFormData] = (0, import_react.useState)(null);
	const handleSave = () => {
		if (!formData) return;
		if (formData.id) {
			updateUser(formData.id, formData);
			toast({ title: "Usuário atualizado com sucesso." });
		} else {
			addUser({
				...formData,
				unitId: currentUser?.unitId || "u1",
				name: formData.name || "Novo Usuário",
				email: formData.email || "",
				password: formData.password || "123456",
				role: formData.role || "padrao",
				assignedAreaIds: formData.assignedAreaIds || [],
				avatarUrl: `https://img.usecurling.com/ppl/thumbnail?seed=${Date.now()}`
			});
			toast({ title: "Usuário criado com sucesso." });
		}
		setFormData(null);
	};
	const handleResetPassword = () => {
		toast({
			title: "E-mail enviado",
			description: `Um link de redefinição de senha foi enviado para ${formData?.email}`
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/components/admin/AdminUsers.tsx:71:5",
		"data-prohibitions": "[editContent]",
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/components/admin/AdminUsers.tsx:72:7",
				"data-prohibitions": "[]",
				className: "flex justify-between items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					"data-uid": "src/components/admin/AdminUsers.tsx:73:9",
					"data-prohibitions": "[]",
					className: "text-lg font-medium",
					children: "Equipe e Acessos"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					"data-uid": "src/components/admin/AdminUsers.tsx:74:9",
					"data-prohibitions": "[]",
					onClick: () => setFormData({
						name: "",
						email: "",
						password: "",
						role: "padrao",
						assignedAreaIds: []
					}),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
						"data-uid": "src/components/admin/AdminUsers.tsx:79:11",
						"data-prohibitions": "[editContent]",
						className: "h-4 w-4 mr-2"
					}), " Novo Usuário"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-uid": "src/components/admin/AdminUsers.tsx:83:7",
				"data-prohibitions": "[editContent]",
				className: "rounded-md border bg-card overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
					"data-uid": "src/components/admin/AdminUsers.tsx:84:9",
					"data-prohibitions": "[editContent]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, {
						"data-uid": "src/components/admin/AdminUsers.tsx:85:11",
						"data-prohibitions": "[]",
						className: "bg-muted/50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
							"data-uid": "src/components/admin/AdminUsers.tsx:86:13",
							"data-prohibitions": "[]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									"data-uid": "src/components/admin/AdminUsers.tsx:87:15",
									"data-prohibitions": "[]",
									children: "Usuário"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									"data-uid": "src/components/admin/AdminUsers.tsx:88:15",
									"data-prohibitions": "[]",
									children: "Função"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									"data-uid": "src/components/admin/AdminUsers.tsx:89:15",
									"data-prohibitions": "[]",
									children: "Áreas Atribuídas"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									"data-uid": "src/components/admin/AdminUsers.tsx:90:15",
									"data-prohibitions": "[]",
									className: "text-right",
									children: "Ação"
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, {
						"data-uid": "src/components/admin/AdminUsers.tsx:93:11",
						"data-prohibitions": "[editContent]",
						children: users.filter((u) => u.unitId === currentUser?.unitId).map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
							"data-uid": "src/components/admin/AdminUsers.tsx:97:17",
							"data-prohibitions": "[editContent]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									"data-uid": "src/components/admin/AdminUsers.tsx:98:19",
									"data-prohibitions": "[editContent]",
									className: "font-medium",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-uid": "src/components/admin/AdminUsers.tsx:99:21",
										"data-prohibitions": "[editContent]",
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											"data-uid": "src/components/admin/AdminUsers.tsx:100:23",
											"data-prohibitions": "[editContent]",
											src: u.avatarUrl,
											alt: "",
											className: "h-8 w-8 rounded-full object-cover"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/components/admin/AdminUsers.tsx:101:23",
											"data-prohibitions": "[editContent]",
											className: "flex flex-col",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"data-uid": "src/components/admin/AdminUsers.tsx:102:25",
												"data-prohibitions": "[editContent]",
												children: u.name
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"data-uid": "src/components/admin/AdminUsers.tsx:103:25",
												"data-prohibitions": "[editContent]",
												className: "text-xs text-muted-foreground",
												children: u.email
											})]
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									"data-uid": "src/components/admin/AdminUsers.tsx:107:19",
									"data-prohibitions": "[editContent]",
									children: u.role === "gestor" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										"data-uid": "src/components/admin/AdminUsers.tsx:109:23",
										"data-prohibitions": "[]",
										variant: "default",
										children: "Gestor"
									}) : u.role === "lider" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										"data-uid": "src/components/admin/AdminUsers.tsx:111:23",
										"data-prohibitions": "[]",
										variant: "secondary",
										className: "bg-primary/20 text-primary",
										children: "Líder"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										"data-uid": "src/components/admin/AdminUsers.tsx:115:23",
										"data-prohibitions": "[]",
										variant: "outline",
										children: "Padrão"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									"data-uid": "src/components/admin/AdminUsers.tsx:118:19",
									"data-prohibitions": "[editContent]",
									className: "text-muted-foreground text-sm",
									children: u.role === "gestor" ? "Acesso Total" : u.assignedAreaIds.map((id) => areas.find((a) => a.id === id)?.name).filter(Boolean).join(", ") || "Nenhuma"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									"data-uid": "src/components/admin/AdminUsers.tsx:126:19",
									"data-prohibitions": "[]",
									className: "text-right",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-uid": "src/components/admin/AdminUsers.tsx:127:21",
										"data-prohibitions": "[]",
										className: "flex items-center justify-end gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											"data-uid": "src/components/admin/AdminUsers.tsx:128:23",
											"data-prohibitions": "[]",
											variant: "ghost",
											size: "icon",
											onClick: () => setFormData(u),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {
												"data-uid": "src/components/admin/AdminUsers.tsx:129:25",
												"data-prohibitions": "[editContent]",
												className: "h-4 w-4"
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											"data-uid": "src/components/admin/AdminUsers.tsx:131:23",
											"data-prohibitions": "[]",
											variant: "ghost",
											size: "icon",
											className: "text-destructive",
											onClick: () => deleteUser(u.id),
											disabled: u.id === currentUser?.id,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
												"data-uid": "src/components/admin/AdminUsers.tsx:138:25",
												"data-prohibitions": "[editContent]",
												className: "h-4 w-4"
											})
										})]
									})
								})
							]
						}, u.id))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				"data-uid": "src/components/admin/AdminUsers.tsx:148:7",
				"data-prohibitions": "[editContent]",
				open: !!formData,
				onOpenChange: (open) => !open && setFormData(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					"data-uid": "src/components/admin/AdminUsers.tsx:149:9",
					"data-prohibitions": "[editContent]",
					className: "max-h-[90vh] overflow-y-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, {
							"data-uid": "src/components/admin/AdminUsers.tsx:150:11",
							"data-prohibitions": "[editContent]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
								"data-uid": "src/components/admin/AdminUsers.tsx:151:13",
								"data-prohibitions": "[editContent]",
								children: formData?.id ? "Editar Usuário" : "Novo Usuário"
							})
						}),
						formData && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-uid": "src/components/admin/AdminUsers.tsx:154:13",
							"data-prohibitions": "[editContent]",
							className: "space-y-4 py-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/components/admin/AdminUsers.tsx:155:15",
									"data-prohibitions": "[]",
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										"data-uid": "src/components/admin/AdminUsers.tsx:156:17",
										"data-prohibitions": "[]",
										children: "Nome Completo"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										"data-uid": "src/components/admin/AdminUsers.tsx:157:17",
										"data-prohibitions": "[editContent]",
										value: formData.name || "",
										onChange: (e) => setFormData({
											...formData,
											name: e.target.value
										}),
										placeholder: "Ex: João da Silva"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/components/admin/AdminUsers.tsx:163:15",
									"data-prohibitions": "[]",
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										"data-uid": "src/components/admin/AdminUsers.tsx:164:17",
										"data-prohibitions": "[]",
										children: "E-mail (Login)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										"data-uid": "src/components/admin/AdminUsers.tsx:165:17",
										"data-prohibitions": "[editContent]",
										type: "email",
										value: formData.email || "",
										onChange: (e) => setFormData({
											...formData,
											email: e.target.value
										}),
										placeholder: "email@empresa.com"
									})]
								}),
								!formData.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/components/admin/AdminUsers.tsx:174:17",
									"data-prohibitions": "[]",
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										"data-uid": "src/components/admin/AdminUsers.tsx:175:19",
										"data-prohibitions": "[]",
										children: "Senha Inicial"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										"data-uid": "src/components/admin/AdminUsers.tsx:176:19",
										"data-prohibitions": "[editContent]",
										type: "text",
										value: formData.password || "",
										onChange: (e) => setFormData({
											...formData,
											password: e.target.value
										}),
										placeholder: "Senha temporária"
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/components/admin/AdminUsers.tsx:184:17",
									"data-prohibitions": "[]",
									className: "flex flex-col space-y-2 pt-2 pb-2 border-y",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										"data-uid": "src/components/admin/AdminUsers.tsx:185:19",
										"data-prohibitions": "[]",
										children: "Gerenciamento de Senha"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-uid": "src/components/admin/AdminUsers.tsx:186:19",
										"data-prohibitions": "[]",
										className: "flex gap-2 items-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											"data-uid": "src/components/admin/AdminUsers.tsx:187:21",
											"data-prohibitions": "[editContent]",
											type: "text",
											value: formData.password || "",
											onChange: (e) => setFormData({
												...formData,
												password: e.target.value
											}),
											placeholder: "Redefinir senha manualmente"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											"data-uid": "src/components/admin/AdminUsers.tsx:193:21",
											"data-prohibitions": "[]",
											variant: "outline",
											size: "icon",
											onClick: handleResetPassword,
											title: "Enviar e-mail de redefinição",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
												"data-uid": "src/components/admin/AdminUsers.tsx:199:23",
												"data-prohibitions": "[editContent]",
												className: "h-4 w-4"
											})
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/components/admin/AdminUsers.tsx:205:15",
									"data-prohibitions": "[]",
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										"data-uid": "src/components/admin/AdminUsers.tsx:206:17",
										"data-prohibitions": "[]",
										children: "Nível de Acesso"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
										"data-uid": "src/components/admin/AdminUsers.tsx:207:17",
										"data-prohibitions": "[]",
										value: formData.role,
										onValueChange: (val) => setFormData({
											...formData,
											role: val
										}),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
											"data-uid": "src/components/admin/AdminUsers.tsx:211:19",
											"data-prohibitions": "[]",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
												"data-uid": "src/components/admin/AdminUsers.tsx:212:21",
												"data-prohibitions": "[editContent]"
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
											"data-uid": "src/components/admin/AdminUsers.tsx:214:19",
											"data-prohibitions": "[]",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													"data-uid": "src/components/admin/AdminUsers.tsx:215:21",
													"data-prohibitions": "[]",
													value: "gestor",
													children: "Gestor (Acesso Total)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													"data-uid": "src/components/admin/AdminUsers.tsx:216:21",
													"data-prohibitions": "[]",
													value: "lider",
													children: "Líder (Gestão e Preços)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													"data-uid": "src/components/admin/AdminUsers.tsx:217:21",
													"data-prohibitions": "[]",
													value: "padrao",
													children: "Usuário Padrão (Apenas Contagem)"
												})
											]
										})]
									})]
								}),
								(formData.role === "padrao" || formData.role === "lider") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/components/admin/AdminUsers.tsx:223:17",
									"data-prohibitions": "[editContent]",
									className: "space-y-2 pt-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										"data-uid": "src/components/admin/AdminUsers.tsx:224:19",
										"data-prohibitions": "[]",
										children: "Áreas de Contagem Permitidas"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										"data-uid": "src/components/admin/AdminUsers.tsx:225:19",
										"data-prohibitions": "[editContent]",
										className: "grid grid-cols-2 gap-3 mt-2 bg-muted/30 p-3 rounded-md border",
										children: areas.map((area) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-uid": "src/components/admin/AdminUsers.tsx:227:23",
											"data-prohibitions": "[editContent]",
											className: "flex items-center space-x-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
												"data-uid": "src/components/admin/AdminUsers.tsx:228:25",
												"data-prohibitions": "[editContent]",
												id: `area-${area.id}`,
												checked: formData.assignedAreaIds?.includes(area.id),
												onCheckedChange: (checked) => {
													const current = formData.assignedAreaIds || [];
													if (checked) setFormData({
														...formData,
														assignedAreaIds: [...current, area.id]
													});
													else setFormData({
														...formData,
														assignedAreaIds: current.filter((id) => id !== area.id)
													});
												}
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												"data-uid": "src/components/admin/AdminUsers.tsx:243:25",
												"data-prohibitions": "[editContent]",
												htmlFor: `area-${area.id}`,
												className: "text-sm font-normal cursor-pointer",
												children: area.name
											})]
										}, area.id))
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
							"data-uid": "src/components/admin/AdminUsers.tsx:256:11",
							"data-prohibitions": "[]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								"data-uid": "src/components/admin/AdminUsers.tsx:257:13",
								"data-prohibitions": "[]",
								variant: "outline",
								onClick: () => setFormData(null),
								children: "Cancelar"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								"data-uid": "src/components/admin/AdminUsers.tsx:260:13",
								"data-prohibitions": "[]",
								onClick: handleSave,
								children: "Salvar Usuário"
							})]
						})
					]
				})
			})
		]
	});
}
//#endregion
export { AdminUsers as default };

//# sourceMappingURL=AdminUsers-BVY9BgmI.js.map