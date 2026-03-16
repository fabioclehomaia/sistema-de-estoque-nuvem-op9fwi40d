import { a as __toESM, n as require_react, t as require_jsx_runtime } from "./jsx-runtime-_UUm3Kvc.js";
import { t as createLucideIcon } from "./createLucideIcon-DsXWCZzV.js";
import { t as ArrowRight } from "./arrow-right-959DhKEJ.js";
import { i as ChefHat, n as Warehouse, r as Package, t as Wine } from "./wine-DUnevcoM.js";
import { t as CircleAlert } from "./circle-alert-DwD_EYUv.js";
import { t as ShieldCheck } from "./shield-check-Dcv6ITi_.js";
import { c as cn, n as useAuthStore, o as MOCK_RECENT_ACTIVITY } from "./useAuthStore-BnSsO7p6.js";
import { I as Link, P as ChevronRight, _ as Button, t as useInventoryStore } from "./index-DZPeaJB5.js";
import { a as CardHeader, n as CardContent, o as CardTitle, t as Card } from "./card-CbzcXmlH.js";
import { c as CartesianGrid, i as BarChart, n as ChartTooltip, o as YAxis, r as ChartTooltipContent, s as XAxis, t as ChartContainer, u as Bar } from "./chart-gsaeQJ6F.js";
var Clock = createLucideIcon("clock", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}], ["path", {
	d: "M12 6v6l4 2",
	key: "mmk7yg"
}]]);
var MapPin = createLucideIcon("map-pin", [["path", {
	d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
	key: "1r0f0z"
}], ["circle", {
	cx: "12",
	cy: "10",
	r: "3",
	key: "ilqhr7"
}]]);
var RefreshCw = createLucideIcon("refresh-cw", [
	["path", {
		d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",
		key: "v9h5vc"
	}],
	["path", {
		d: "M21 3v5h-5",
		key: "1q7to0"
	}],
	["path", {
		d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",
		key: "3uifl3"
	}],
	["path", {
		d: "M8 16H3v5",
		key: "1cv678"
	}]
]);
//#endregion
//#region src/components/WidgetErrorBoundary.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var WidgetErrorBoundary = class extends import_react.Component {
	state = { hasError: false };
	static getDerivedStateFromError(_) {
		return { hasError: true };
	}
	componentDidCatch(error, errorInfo) {
		console.error("Widget error caught:", error, errorInfo);
	}
	render() {
		if (this.state.hasError) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-uid": "src/components/WidgetErrorBoundary.tsx:29:9",
			"data-prohibitions": "[]",
			className: "flex flex-col items-center justify-center p-6 text-center h-full min-h-[150px] border border-dashed border-destructive/20 rounded-lg bg-destructive/5 animate-fade-in",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
					"data-uid": "src/components/WidgetErrorBoundary.tsx:30:11",
					"data-prohibitions": "[editContent]",
					className: "h-8 w-8 text-destructive mb-3"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					"data-uid": "src/components/WidgetErrorBoundary.tsx:31:11",
					"data-prohibitions": "[]",
					className: "text-sm font-medium mb-1 text-foreground",
					children: "Não foi possível carregar este widget."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					"data-uid": "src/components/WidgetErrorBoundary.tsx:34:11",
					"data-prohibitions": "[]",
					className: "text-xs text-muted-foreground mb-4",
					children: "Ocorreu um erro interno ao renderizar o componente."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					"data-uid": "src/components/WidgetErrorBoundary.tsx:37:11",
					"data-prohibitions": "[]",
					variant: "outline",
					size: "sm",
					onClick: () => this.setState({ hasError: false }),
					className: "border-destructive/30 hover:bg-destructive/10 text-destructive",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
						"data-uid": "src/components/WidgetErrorBoundary.tsx:43:13",
						"data-prohibitions": "[editContent]",
						className: "h-4 w-4 mr-2"
					}), " Tentar novamente"]
				})
			]
		});
		return this.props.children;
	}
};
//#endregion
//#region src/components/dashboard/OverviewWidgets.tsx
function OverviewWidgets() {
	const { products, getTotalCount, counts } = useInventoryStore();
	const safeProducts = products || [];
	const safeCounts = counts || {};
	const itemsCounted = safeProducts.filter((p) => getTotalCount(p.id) > 0).length;
	const lowStockItems = safeProducts.filter((p) => {
		const total = getTotalCount(p.id);
		return total > 0 && total < (p.minStock || 0);
	});
	const activeSubAreasSet = /* @__PURE__ */ new Set();
	Object.values(safeCounts).forEach((productCounts) => {
		Object.keys(productCounts || {}).forEach((subAreaId) => activeSubAreasSet.add(subAreaId));
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/components/dashboard/OverviewWidgets.tsx:23:5",
		"data-prohibitions": "[editContent]",
		className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				"data-uid": "src/components/dashboard/OverviewWidgets.tsx:24:7",
				"data-prohibitions": "[editContent]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					"data-uid": "src/components/dashboard/OverviewWidgets.tsx:25:9",
					"data-prohibitions": "[]",
					className: "flex flex-row items-center justify-between pb-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						"data-uid": "src/components/dashboard/OverviewWidgets.tsx:26:11",
						"data-prohibitions": "[]",
						className: "text-sm font-medium",
						children: "Itens Contados"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, {
						"data-uid": "src/components/dashboard/OverviewWidgets.tsx:27:11",
						"data-prohibitions": "[editContent]",
						className: "h-4 w-4 text-muted-foreground"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
					"data-uid": "src/components/dashboard/OverviewWidgets.tsx:29:9",
					"data-prohibitions": "[editContent]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-uid": "src/components/dashboard/OverviewWidgets.tsx:30:11",
						"data-prohibitions": "[editContent]",
						className: "text-2xl font-bold",
						children: [
							itemsCounted,
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								"data-uid": "src/components/dashboard/OverviewWidgets.tsx:32:13",
								"data-prohibitions": "[editContent]",
								className: "text-sm font-normal text-muted-foreground",
								children: ["/ ", safeProducts.length]
							})
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				"data-uid": "src/components/dashboard/OverviewWidgets.tsx:38:7",
				"data-prohibitions": "[editContent]",
				className: "border-warning/50 bg-warning/5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					"data-uid": "src/components/dashboard/OverviewWidgets.tsx:39:9",
					"data-prohibitions": "[]",
					className: "flex flex-row items-center justify-between pb-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						"data-uid": "src/components/dashboard/OverviewWidgets.tsx:40:11",
						"data-prohibitions": "[]",
						className: "text-sm font-medium text-warning-foreground",
						children: "Alerta de Estoque"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
						"data-uid": "src/components/dashboard/OverviewWidgets.tsx:43:11",
						"data-prohibitions": "[editContent]",
						className: "h-4 w-4 text-warning"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					"data-uid": "src/components/dashboard/OverviewWidgets.tsx:45:9",
					"data-prohibitions": "[editContent]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-uid": "src/components/dashboard/OverviewWidgets.tsx:46:11",
						"data-prohibitions": "[editContent]",
						className: "text-2xl font-bold text-warning-foreground",
						children: lowStockItems.length
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						"data-uid": "src/components/dashboard/OverviewWidgets.tsx:47:11",
						"data-prohibitions": "[]",
						className: "text-xs text-muted-foreground",
						children: "Abaixo do nível mínimo"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				"data-uid": "src/components/dashboard/OverviewWidgets.tsx:50:7",
				"data-prohibitions": "[editContent]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					"data-uid": "src/components/dashboard/OverviewWidgets.tsx:51:9",
					"data-prohibitions": "[]",
					className: "flex flex-row items-center justify-between pb-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						"data-uid": "src/components/dashboard/OverviewWidgets.tsx:52:11",
						"data-prohibitions": "[]",
						className: "text-sm font-medium",
						children: "Sub-áreas Ativas"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
						"data-uid": "src/components/dashboard/OverviewWidgets.tsx:53:11",
						"data-prohibitions": "[editContent]",
						className: "h-4 w-4 text-muted-foreground"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					"data-uid": "src/components/dashboard/OverviewWidgets.tsx:55:9",
					"data-prohibitions": "[editContent]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-uid": "src/components/dashboard/OverviewWidgets.tsx:56:11",
						"data-prohibitions": "[editContent]",
						className: "text-2xl font-bold",
						children: activeSubAreasSet.size
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						"data-uid": "src/components/dashboard/OverviewWidgets.tsx:57:11",
						"data-prohibitions": "[]",
						className: "text-xs text-muted-foreground",
						children: "Com contagem hoje"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				"data-uid": "src/components/dashboard/OverviewWidgets.tsx:60:7",
				"data-prohibitions": "[]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					"data-uid": "src/components/dashboard/OverviewWidgets.tsx:61:9",
					"data-prohibitions": "[]",
					className: "flex flex-row items-center justify-between pb-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						"data-uid": "src/components/dashboard/OverviewWidgets.tsx:62:11",
						"data-prohibitions": "[]",
						className: "text-sm font-medium",
						children: "Última Att."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
						"data-uid": "src/components/dashboard/OverviewWidgets.tsx:63:11",
						"data-prohibitions": "[editContent]",
						className: "h-4 w-4 text-muted-foreground"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					"data-uid": "src/components/dashboard/OverviewWidgets.tsx:65:9",
					"data-prohibitions": "[]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-uid": "src/components/dashboard/OverviewWidgets.tsx:66:11",
						"data-prohibitions": "[]",
						className: "text-2xl font-bold",
						children: "Agora"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						"data-uid": "src/components/dashboard/OverviewWidgets.tsx:67:11",
						"data-prohibitions": "[]",
						className: "text-xs text-muted-foreground",
						children: "Atualizado"
					})]
				})]
			})
		]
	});
}
//#endregion
//#region src/components/dashboard/LowStockChart.tsx
function LowStockChart() {
	const { products, getTotalCount } = useInventoryStore();
	const chartData = (products || []).filter((p) => {
		const total = getTotalCount(p.id);
		return total > 0 && total < (p.minStock || 0);
	}).map((p) => ({
		name: p.name?.split(" ")[0] || "Desconhecido",
		atual: getTotalCount(p.id),
		minimo: p.minStock || 0
	})).slice(0, 5);
	if (chartData.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-uid": "src/components/dashboard/LowStockChart.tsx:23:7",
		"data-prohibitions": "[]",
		className: "flex h-[300px] items-center justify-center text-muted-foreground border border-dashed rounded-lg bg-muted/20",
		children: "Nenhum item com estoque abaixo do nível mínimo."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartContainer, {
		"data-uid": "src/components/dashboard/LowStockChart.tsx:30:5",
		"data-prohibitions": "[]",
		config: { atual: {
			label: "Estoque Atual",
			color: "hsl(var(--warning))"
		} },
		className: "h-[300px] w-full",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
			"data-uid": "src/components/dashboard/LowStockChart.tsx:34:7",
			"data-prohibitions": "[]",
			data: chartData,
			margin: {
				top: 20,
				right: 0,
				left: -20,
				bottom: 0
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
					"data-uid": "src/components/dashboard/LowStockChart.tsx:35:9",
					"data-prohibitions": "[editContent]",
					strokeDasharray: "3 3",
					vertical: false
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
					"data-uid": "src/components/dashboard/LowStockChart.tsx:36:9",
					"data-prohibitions": "[editContent]",
					dataKey: "name",
					fontSize: 12,
					tickLine: false,
					axisLine: false
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
					"data-uid": "src/components/dashboard/LowStockChart.tsx:37:9",
					"data-prohibitions": "[editContent]",
					fontSize: 12,
					tickLine: false,
					axisLine: false
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltip, {
					"data-uid": "src/components/dashboard/LowStockChart.tsx:38:9",
					"data-prohibitions": "[editContent]",
					content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltipContent, {
						"data-uid": "src/components/dashboard/LowStockChart.tsx:38:32",
						"data-prohibitions": "[editContent]"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
					"data-uid": "src/components/dashboard/LowStockChart.tsx:39:9",
					"data-prohibitions": "[editContent]",
					dataKey: "atual",
					fill: "var(--color-atual)",
					radius: [
						4,
						4,
						0,
						0
					]
				})
			]
		})
	});
}
//#endregion
//#region src/components/ui/skeleton.tsx
function Skeleton({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-uid": "src/components/ui/skeleton.tsx:5:10",
		"data-prohibitions": "[editContent]",
		className: cn("animate-pulse rounded-md bg-muted", className),
		...props
	});
}
//#endregion
//#region src/components/dashboard/DashboardSkeleton.tsx
function DashboardSkeleton() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/components/dashboard/DashboardSkeleton.tsx:5:5",
		"data-prohibitions": "[editContent]",
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/components/dashboard/DashboardSkeleton.tsx:6:7",
				"data-prohibitions": "[]",
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-uid": "src/components/dashboard/DashboardSkeleton.tsx:7:9",
					"data-prohibitions": "[]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {
						"data-uid": "src/components/dashboard/DashboardSkeleton.tsx:8:11",
						"data-prohibitions": "[editContent]",
						className: "h-8 w-48 mb-2"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {
						"data-uid": "src/components/dashboard/DashboardSkeleton.tsx:9:11",
						"data-prohibitions": "[editContent]",
						className: "h-4 w-64"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {
					"data-uid": "src/components/dashboard/DashboardSkeleton.tsx:11:9",
					"data-prohibitions": "[editContent]",
					className: "h-11 w-full sm:w-40 rounded-md"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-uid": "src/components/dashboard/DashboardSkeleton.tsx:13:7",
				"data-prohibitions": "[editContent]",
				className: "grid gap-4 sm:grid-cols-3",
				children: [
					1,
					2,
					3
				].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {
					"data-uid": "src/components/dashboard/DashboardSkeleton.tsx:15:11",
					"data-prohibitions": "[editContent]",
					className: "h-[90px] w-full rounded-lg"
				}, i))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-uid": "src/components/dashboard/DashboardSkeleton.tsx:18:7",
				"data-prohibitions": "[editContent]",
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					1,
					2,
					3,
					4
				].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {
					"data-uid": "src/components/dashboard/DashboardSkeleton.tsx:20:11",
					"data-prohibitions": "[editContent]",
					className: "h-28 w-full rounded-lg"
				}, i))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/components/dashboard/DashboardSkeleton.tsx:23:7",
				"data-prohibitions": "[]",
				className: "grid gap-6 md:grid-cols-2 lg:grid-cols-7",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {
					"data-uid": "src/components/dashboard/DashboardSkeleton.tsx:24:9",
					"data-prohibitions": "[editContent]",
					className: "lg:col-span-4 h-[350px] rounded-lg"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {
					"data-uid": "src/components/dashboard/DashboardSkeleton.tsx:25:9",
					"data-prohibitions": "[editContent]",
					className: "lg:col-span-3 h-[350px] rounded-lg"
				})]
			})
		]
	});
}
//#endregion
//#region src/pages/Index.tsx
var iconMap = {
	Package,
	ChefHat,
	Wine,
	Warehouse
};
function DashboardError({ onRetry }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/Index.tsx:33:5",
		"data-prohibitions": "[]",
		className: "flex flex-col items-center justify-center py-20 text-center space-y-4 animate-fade-in-up",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
				"data-uid": "src/pages/Index.tsx:34:7",
				"data-prohibitions": "[editContent]",
				className: "h-12 w-12 text-destructive"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				"data-uid": "src/pages/Index.tsx:35:7",
				"data-prohibitions": "[]",
				className: "text-xl font-bold",
				children: "Falha ao carregar o Dashboard"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				"data-uid": "src/pages/Index.tsx:36:7",
				"data-prohibitions": "[]",
				className: "text-muted-foreground max-w-md",
				children: "Ocorreu um erro inesperado ao buscar os dados do seu estoque. Verifique sua conexão e tente novamente."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				"data-uid": "src/pages/Index.tsx:40:7",
				"data-prohibitions": "[]",
				onClick: onRetry,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
					"data-uid": "src/pages/Index.tsx:41:9",
					"data-prohibitions": "[editContent]",
					className: "mr-2 h-4 w-4"
				}), " Tentar Novamente"]
			})
		]
	});
}
function Index() {
	const { user } = useAuthStore();
	const { areas, subAreas } = useInventoryStore();
	const [isLoading, setIsLoading] = (0, import_react.useState)(true);
	const [hasError, setHasError] = (0, import_react.useState)(false);
	const fetchDashboardData = (0, import_react.useCallback)(() => {
		let isMounted = true;
		setIsLoading(true);
		setHasError(false);
		setTimeout(() => {
			if (!isMounted) return;
			if (!user) setHasError(true);
			else setIsLoading(false);
		}, 600);
		return () => {
			isMounted = false;
		};
	}, [user]);
	(0, import_react.useEffect)(() => {
		return fetchDashboardData();
	}, [fetchDashboardData]);
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardSkeleton, {
		"data-uid": "src/pages/Index.tsx:76:25",
		"data-prohibitions": "[editContent]"
	});
	if (hasError) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardError, {
		"data-uid": "src/pages/Index.tsx:77:24",
		"data-prohibitions": "[editContent]",
		onRetry: fetchDashboardData
	});
	const isManager = user?.role === "gestor" || user?.role === "lider";
	const isGestorMaster = user?.role === "gestor" && user?.email === "owner@estoquecena.com";
	const safeAreas = areas || [];
	const safeSubAreas = subAreas || [];
	const visibleAreas = isManager ? safeAreas : safeAreas.filter((a) => user?.assignedAreaIds?.includes(a.id));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-uid": "src/pages/Index.tsx:90:5",
		"data-prohibitions": "[editContent]",
		className: "space-y-6 animate-fade-in",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/pages/Index.tsx:91:7",
				"data-prohibitions": "[editContent]",
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-uid": "src/pages/Index.tsx:92:9",
					"data-prohibitions": "[editContent]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-uid": "src/pages/Index.tsx:93:11",
						"data-prohibitions": "[editContent]",
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							"data-uid": "src/pages/Index.tsx:94:13",
							"data-prohibitions": "[editContent]",
							className: "text-2xl font-bold tracking-tight",
							children: isManager ? "Visão Geral" : "Suas Áreas de Contagem"
						}), isGestorMaster && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							"data-uid": "src/pages/Index.tsx:98:15",
							"data-prohibitions": "[]",
							className: "inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-1 text-xs font-semibold text-primary border border-primary/20",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
								"data-uid": "src/pages/Index.tsx:99:17",
								"data-prohibitions": "[editContent]",
								className: "h-3 w-3"
							}), " Gestor Master"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						"data-uid": "src/pages/Index.tsx:103:11",
						"data-prohibitions": "[]",
						className: "text-muted-foreground",
						children: "Resumo do estoque atualizado em tempo real."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					"data-uid": "src/pages/Index.tsx:105:9",
					"data-prohibitions": "[]",
					asChild: true,
					size: "lg",
					className: "w-full sm:w-auto shadow-elevation",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						"data-uid": "src/pages/Index.tsx:106:11",
						"data-prohibitions": "[]",
						to: "/areas",
						children: ["Iniciar Contagem ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
							"data-uid": "src/pages/Index.tsx:107:30",
							"data-prohibitions": "[editContent]",
							className: "ml-2 h-4 w-4"
						})]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-uid": "src/pages/Index.tsx:112:7",
				"data-prohibitions": "[editContent]",
				className: "grid gap-4 sm:grid-cols-3",
				children: [visibleAreas.map((area) => {
					const Icon = iconMap[area.iconName] || Package;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						"data-uid": "src/pages/Index.tsx:116:13",
						"data-prohibitions": "[editContent]",
						to: `/areas/${area.id}`,
						className: "block group",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							"data-uid": "src/pages/Index.tsx:117:15",
							"data-prohibitions": "[editContent]",
							className: "transition-all duration-200 group-hover:border-primary/50 group-hover:shadow-md h-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
								"data-uid": "src/pages/Index.tsx:118:17",
								"data-prohibitions": "[editContent]",
								className: "flex flex-row items-center justify-between p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-uid": "src/pages/Index.tsx:119:19",
									"data-prohibitions": "[editContent]",
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										"data-uid": "src/pages/Index.tsx:120:21",
										"data-prohibitions": "[]",
										className: "flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
											"data-uid": "src/pages/Index.tsx:121:23",
											"data-prohibitions": "[editContent]",
											className: "h-5 w-5"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-uid": "src/pages/Index.tsx:123:21",
										"data-prohibitions": "[editContent]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
											"data-uid": "src/pages/Index.tsx:124:23",
											"data-prohibitions": "[editContent]",
											className: "text-base",
											children: area.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											"data-uid": "src/pages/Index.tsx:125:23",
											"data-prohibitions": "[editContent]",
											className: "text-xs text-muted-foreground mt-0.5",
											children: [safeSubAreas.filter((sa) => sa.areaId === area.id).length, " sub-áreas"]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
									"data-uid": "src/pages/Index.tsx:130:19",
									"data-prohibitions": "[editContent]",
									className: "h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors"
								})]
							})
						})
					}, area.id);
				}), visibleAreas.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"data-uid": "src/pages/Index.tsx:137:11",
					"data-prohibitions": "[]",
					className: "col-span-full py-12 text-center text-muted-foreground border border-dashed rounded-lg bg-card",
					children: "Você não possui áreas atribuídas para contagem."
				})]
			}),
			isManager && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(WidgetErrorBoundary, {
				"data-uid": "src/pages/Index.tsx:144:9",
				"data-prohibitions": "[editContent]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OverviewWidgets, {
					"data-uid": "src/pages/Index.tsx:145:11",
					"data-prohibitions": "[editContent]"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-uid": "src/pages/Index.tsx:146:11",
					"data-prohibitions": "[editContent]",
					className: "grid gap-6 md:grid-cols-2 lg:grid-cols-7 mt-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						"data-uid": "src/pages/Index.tsx:147:13",
						"data-prohibitions": "[]",
						className: "lg:col-span-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
							"data-uid": "src/pages/Index.tsx:148:15",
							"data-prohibitions": "[]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
								"data-uid": "src/pages/Index.tsx:149:17",
								"data-prohibitions": "[]",
								children: "Itens com Baixo Estoque"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
							"data-uid": "src/pages/Index.tsx:151:15",
							"data-prohibitions": "[]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WidgetErrorBoundary, {
								"data-uid": "src/pages/Index.tsx:152:17",
								"data-prohibitions": "[]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LowStockChart, {
									"data-uid": "src/pages/Index.tsx:153:19",
									"data-prohibitions": "[editContent]"
								})
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						"data-uid": "src/pages/Index.tsx:158:13",
						"data-prohibitions": "[editContent]",
						className: "lg:col-span-3 flex flex-col",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
							"data-uid": "src/pages/Index.tsx:159:15",
							"data-prohibitions": "[]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
								"data-uid": "src/pages/Index.tsx:160:17",
								"data-prohibitions": "[]",
								children: "Atividade Recente"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
							"data-uid": "src/pages/Index.tsx:162:15",
							"data-prohibitions": "[editContent]",
							className: "flex-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WidgetErrorBoundary, {
								"data-uid": "src/pages/Index.tsx:163:17",
								"data-prohibitions": "[editContent]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									"data-uid": "src/pages/Index.tsx:164:19",
									"data-prohibitions": "[editContent]",
									className: "space-y-6",
									children: MOCK_RECENT_ACTIVITY.map((activity, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-uid": "src/pages/Index.tsx:166:23",
										"data-prohibitions": "[editContent]",
										className: "flex items-center gap-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												"data-uid": "src/pages/Index.tsx:167:25",
												"data-prohibitions": "[editContent]",
												className: "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"data-uid": "src/pages/Index.tsx:168:27",
													"data-prohibitions": "[editContent]",
													className: "text-sm font-semibold text-primary",
													children: activity.user.charAt(0)
												}), i !== MOCK_RECENT_ACTIVITY.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													"data-uid": "src/pages/Index.tsx:172:29",
													"data-prohibitions": "[editContent]",
													className: "absolute left-1/2 top-10 h-6 w-px -translate-x-1/2 bg-border"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												"data-uid": "src/pages/Index.tsx:175:25",
												"data-prohibitions": "[editContent]",
												className: "flex flex-col gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													"data-uid": "src/pages/Index.tsx:176:27",
													"data-prohibitions": "[editContent]",
													className: "text-sm font-medium leading-none",
													children: activity.user
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													"data-uid": "src/pages/Index.tsx:177:27",
													"data-prohibitions": "[editContent]",
													className: "text-sm text-muted-foreground",
													children: ["Atualizou ", activity.area]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												"data-uid": "src/pages/Index.tsx:179:25",
												"data-prohibitions": "[editContent]",
												className: "ml-auto text-xs text-muted-foreground",
												children: activity.time
											})
										]
									}, activity.id))
								})
							})
						})]
					})]
				})]
			})
		]
	});
}
//#endregion
export { Index as default };

//# sourceMappingURL=Index-CRgu7hpw.js.map