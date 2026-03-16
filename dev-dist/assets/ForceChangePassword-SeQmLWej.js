import { a as __toESM, n as require_react, t as require_jsx_runtime } from "./jsx-runtime-_UUm3Kvc.js";
import "./react-dom-D3howuSn.js";
import { t as CircleAlert } from "./circle-alert-DwD_EYUv.js";
import { t as ShieldCheck } from "./shield-check-Dcv6ITi_.js";
import { n as useAuthStore } from "./useAuthStore-BnSsO7p6.js";
import { O as useToast, R as useNavigate, _ as Button, j as Lock, n as Label, r as Input } from "./index-DZPeaJB5.js";
import { a as CardHeader, n as CardContent, o as CardTitle, r as CardDescription, t as Card } from "./card-CbzcXmlH.js";
//#region src/pages/ForceChangePassword.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function ForceChangePassword() {
	const navigate = useNavigate();
	const { toast } = useToast();
	const { user, updateUser } = useAuthStore();
	const [password, setPassword] = (0, import_react.useState)("");
	const [confirmPassword, setConfirmPassword] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const validate = (pass) => {
		if (pass.length < 6) return "A senha deve ter pelo menos 6 caracteres.";
		if (!/[a-zA-Z]/.test(pass)) return "A senha deve conter pelo menos uma letra.";
		if (!/[0-9]/.test(pass)) return "A senha deve conter pelo menos um número.";
		if (pass === "Estoquecena123") return "A nova senha não pode ser igual à senha padrão.";
		return null;
	};
	const handleSubmit = (e) => {
		e.preventDefault();
		setError("");
		if (password !== confirmPassword) {
			setError("As senhas não coincidem.");
			return;
		}
		const validationError = validate(password);
		if (validationError) {
			setError(validationError);
			return;
		}
		if (user) {
			updateUser(user.id, { password });
			toast({
				title: "Senha atualizada com sucesso",
				description: "Seu acesso seguro foi configurado. Bem-vindo(a)!"
			});
			navigate("/");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-uid": "src/pages/ForceChangePassword.tsx:54:5",
		"data-prohibitions": "[editContent]",
		className: "min-h-screen flex items-center justify-center bg-muted/30 p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			"data-uid": "src/pages/ForceChangePassword.tsx:55:7",
			"data-prohibitions": "[editContent]",
			className: "w-full max-w-md animate-fade-in-up",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
				"data-uid": "src/pages/ForceChangePassword.tsx:56:9",
				"data-prohibitions": "[]",
				className: "space-y-1 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-uid": "src/pages/ForceChangePassword.tsx:57:11",
						"data-prohibitions": "[]",
						className: "flex justify-center mb-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"data-uid": "src/pages/ForceChangePassword.tsx:58:13",
							"data-prohibitions": "[]",
							className: "flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
								"data-uid": "src/pages/ForceChangePassword.tsx:59:15",
								"data-prohibitions": "[editContent]",
								className: "h-6 w-6"
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						"data-uid": "src/pages/ForceChangePassword.tsx:62:11",
						"data-prohibitions": "[]",
						className: "text-2xl font-bold tracking-tight",
						children: "Atualize sua Senha"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
						"data-uid": "src/pages/ForceChangePassword.tsx:63:11",
						"data-prohibitions": "[]",
						children: "Como este é seu primeiro acesso, ou sua senha foi resetada, defina uma nova senha segura para continuar."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
				"data-uid": "src/pages/ForceChangePassword.tsx:68:9",
				"data-prohibitions": "[editContent]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					"data-uid": "src/pages/ForceChangePassword.tsx:69:11",
					"data-prohibitions": "[editContent]",
					onSubmit: handleSubmit,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-uid": "src/pages/ForceChangePassword.tsx:70:13",
							"data-prohibitions": "[]",
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								"data-uid": "src/pages/ForceChangePassword.tsx:71:15",
								"data-prohibitions": "[]",
								htmlFor: "password",
								children: "Nova Senha"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/ForceChangePassword.tsx:72:15",
								"data-prohibitions": "[]",
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
									"data-uid": "src/pages/ForceChangePassword.tsx:73:17",
									"data-prohibitions": "[editContent]",
									className: "absolute left-3 top-3 h-4 w-4 text-muted-foreground"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									"data-uid": "src/pages/ForceChangePassword.tsx:74:17",
									"data-prohibitions": "[editContent]",
									id: "password",
									type: "password",
									placeholder: "Mínimo de 6 caracteres (letras e números)",
									className: "pl-9",
									value: password,
									onChange: (e) => setPassword(e.target.value),
									required: true
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-uid": "src/pages/ForceChangePassword.tsx:85:13",
							"data-prohibitions": "[]",
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								"data-uid": "src/pages/ForceChangePassword.tsx:86:15",
								"data-prohibitions": "[]",
								htmlFor: "confirmPassword",
								children: "Confirme a Nova Senha"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-uid": "src/pages/ForceChangePassword.tsx:87:15",
								"data-prohibitions": "[]",
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
									"data-uid": "src/pages/ForceChangePassword.tsx:88:17",
									"data-prohibitions": "[editContent]",
									className: "absolute left-3 top-3 h-4 w-4 text-muted-foreground"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									"data-uid": "src/pages/ForceChangePassword.tsx:89:17",
									"data-prohibitions": "[editContent]",
									id: "confirmPassword",
									type: "password",
									placeholder: "Repita a senha",
									className: "pl-9",
									value: confirmPassword,
									onChange: (e) => setConfirmPassword(e.target.value),
									required: true
								})]
							})]
						}),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-uid": "src/pages/ForceChangePassword.tsx:101:15",
							"data-prohibitions": "[editContent]",
							className: "flex items-start gap-2 text-sm text-destructive bg-destructive/10 p-3 rounded-md animate-fade-in",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
								"data-uid": "src/pages/ForceChangePassword.tsx:102:17",
								"data-prohibitions": "[editContent]",
								className: "h-4 w-4 mt-0.5 shrink-0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								"data-uid": "src/pages/ForceChangePassword.tsx:103:17",
								"data-prohibitions": "[editContent]",
								children: error
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							"data-uid": "src/pages/ForceChangePassword.tsx:106:13",
							"data-prohibitions": "[]",
							type: "submit",
							className: "w-full",
							children: "Salvar e Continuar"
						})
					]
				})
			})]
		})
	});
}
//#endregion
export { ForceChangePassword as default };

//# sourceMappingURL=ForceChangePassword-SeQmLWej.js.map