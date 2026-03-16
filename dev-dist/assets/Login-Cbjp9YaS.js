import { a as __toESM, n as require_react, t as require_jsx_runtime } from "./jsx-runtime-_UUm3Kvc.js";
import "./react-dom-D3howuSn.js";
import { t as ArrowRight } from "./arrow-right-959DhKEJ.js";
import { t as CircleAlert } from "./circle-alert-DwD_EYUv.js";
import { t as Mail } from "./mail-CmC_AEDD.js";
import { n as useAuthStore } from "./useAuthStore-BnSsO7p6.js";
import { O as useToast, R as useNavigate, _ as Button, j as Lock, n as Label, r as Input } from "./index-DZPeaJB5.js";
import { a as CardHeader, i as CardFooter, n as CardContent, o as CardTitle, r as CardDescription, t as Card } from "./card-CbzcXmlH.js";
//#region src/pages/Login.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function Login() {
	const navigate = useNavigate();
	const { toast } = useToast();
	const { login, resetPassword } = useAuthStore();
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [isForgot, setIsForgot] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const handleLogin = (e) => {
		e.preventDefault();
		setError("");
		if (login(email, password)) {
			toast({
				title: "Bem-vindo(a)!",
				description: "Login realizado com sucesso."
			});
			navigate("/");
		} else setError("E-mail ou senha incorretos.");
	};
	const handleForgot = (e) => {
		e.preventDefault();
		setError("");
		if (!email) {
			setError("Por favor, insira seu e-mail.");
			return;
		}
		if (resetPassword(email)) {
			toast({
				title: "E-mail enviado",
				description: "Instruções para redefinir a senha foram enviadas."
			});
			setIsForgot(false);
		} else setError("E-mail não encontrado no sistema.");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-uid": "src/pages/Login.tsx:58:5",
		"data-prohibitions": "[editContent]",
		className: "min-h-screen flex items-center justify-center bg-muted/30 p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			"data-uid": "src/pages/Login.tsx:59:7",
			"data-prohibitions": "[editContent]",
			className: "w-full max-w-md animate-fade-in-up",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					"data-uid": "src/pages/Login.tsx:60:9",
					"data-prohibitions": "[editContent]",
					className: "space-y-1 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"data-uid": "src/pages/Login.tsx:61:11",
							"data-prohibitions": "[]",
							className: "flex justify-center mb-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								"data-uid": "src/pages/Login.tsx:62:13",
								"data-prohibitions": "[]",
								className: "flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"data-uid": "src/pages/Login.tsx:63:15",
									"data-prohibitions": "[]",
									className: "text-2xl font-bold",
									children: "E"
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
							"data-uid": "src/pages/Login.tsx:66:11",
							"data-prohibitions": "[]",
							className: "text-2xl font-bold tracking-tight",
							children: "Estoque Cena"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
							"data-uid": "src/pages/Login.tsx:67:11",
							"data-prohibitions": "[editContent]",
							children: isForgot ? "Recupere o acesso à sua conta" : "Acesse o sistema para gerenciar seu estoque"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
					"data-uid": "src/pages/Login.tsx:73:9",
					"data-prohibitions": "[editContent]",
					children: isForgot ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						"data-uid": "src/pages/Login.tsx:75:13",
						"data-prohibitions": "[editContent]",
						onSubmit: handleForgot,
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/Login.tsx:76:15",
								"data-prohibitions": "[]",
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									"data-uid": "src/pages/Login.tsx:77:17",
									"data-prohibitions": "[]",
									htmlFor: "email",
									children: "E-mail"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/pages/Login.tsx:78:17",
									"data-prohibitions": "[]",
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
										"data-uid": "src/pages/Login.tsx:79:19",
										"data-prohibitions": "[editContent]",
										className: "absolute left-3 top-3 h-4 w-4 text-muted-foreground"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										"data-uid": "src/pages/Login.tsx:80:19",
										"data-prohibitions": "[editContent]",
										id: "email",
										type: "email",
										placeholder: "seu@email.com",
										className: "pl-9",
										value: email,
										onChange: (e) => setEmail(e.target.value),
										required: true
									})]
								})]
							}),
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/Login.tsx:92:17",
								"data-prohibitions": "[editContent]",
								className: "flex items-center gap-2 text-sm text-destructive bg-destructive/10 p-2 rounded-md",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
									"data-uid": "src/pages/Login.tsx:93:19",
									"data-prohibitions": "[editContent]",
									className: "h-4 w-4"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									"data-uid": "src/pages/Login.tsx:94:19",
									"data-prohibitions": "[editContent]",
									children: error
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								"data-uid": "src/pages/Login.tsx:97:15",
								"data-prohibitions": "[]",
								type: "submit",
								className: "w-full",
								children: "Enviar Link de Recuperação"
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						"data-uid": "src/pages/Login.tsx:102:13",
						"data-prohibitions": "[editContent]",
						onSubmit: handleLogin,
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/Login.tsx:103:15",
								"data-prohibitions": "[]",
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									"data-uid": "src/pages/Login.tsx:104:17",
									"data-prohibitions": "[]",
									htmlFor: "email",
									children: "E-mail"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/pages/Login.tsx:105:17",
									"data-prohibitions": "[]",
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
										"data-uid": "src/pages/Login.tsx:106:19",
										"data-prohibitions": "[editContent]",
										className: "absolute left-3 top-3 h-4 w-4 text-muted-foreground"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										"data-uid": "src/pages/Login.tsx:107:19",
										"data-prohibitions": "[editContent]",
										id: "email",
										type: "email",
										placeholder: "seu@email.com",
										className: "pl-9",
										value: email,
										onChange: (e) => setEmail(e.target.value),
										required: true
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/Login.tsx:118:15",
								"data-prohibitions": "[]",
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									"data-uid": "src/pages/Login.tsx:119:17",
									"data-prohibitions": "[]",
									className: "flex items-center justify-between",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										"data-uid": "src/pages/Login.tsx:120:19",
										"data-prohibitions": "[]",
										htmlFor: "password",
										children: "Senha"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/pages/Login.tsx:122:17",
									"data-prohibitions": "[]",
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
										"data-uid": "src/pages/Login.tsx:123:19",
										"data-prohibitions": "[editContent]",
										className: "absolute left-3 top-3 h-4 w-4 text-muted-foreground"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										"data-uid": "src/pages/Login.tsx:124:19",
										"data-prohibitions": "[editContent]",
										id: "password",
										type: "password",
										placeholder: "••••••••",
										className: "pl-9",
										value: password,
										onChange: (e) => setPassword(e.target.value),
										required: true
									})]
								})]
							}),
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/Login.tsx:136:17",
								"data-prohibitions": "[editContent]",
								className: "flex items-center gap-2 text-sm text-destructive bg-destructive/10 p-2 rounded-md",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
									"data-uid": "src/pages/Login.tsx:137:19",
									"data-prohibitions": "[editContent]",
									className: "h-4 w-4"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									"data-uid": "src/pages/Login.tsx:138:19",
									"data-prohibitions": "[editContent]",
									children: error
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								"data-uid": "src/pages/Login.tsx:141:15",
								"data-prohibitions": "[]",
								type: "submit",
								className: "w-full text-base h-11",
								children: ["Entrar ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
									"data-uid": "src/pages/Login.tsx:142:24",
									"data-prohibitions": "[editContent]",
									className: "ml-2 h-4 w-4"
								})]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardFooter, {
					"data-uid": "src/pages/Login.tsx:147:9",
					"data-prohibitions": "[editContent]",
					className: "flex justify-center border-t p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						"data-uid": "src/pages/Login.tsx:148:11",
						"data-prohibitions": "[editContent]",
						variant: "link",
						className: "text-sm",
						onClick: () => {
							setIsForgot(!isForgot);
							setError("");
						},
						children: isForgot ? "Voltar para o Login" : "Esqueceu sua senha?"
					})
				})
			]
		})
	});
}
//#endregion
export { Login as default };

//# sourceMappingURL=Login-Cbjp9YaS.js.map