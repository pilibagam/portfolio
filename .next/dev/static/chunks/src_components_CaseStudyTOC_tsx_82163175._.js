(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/CaseStudyTOC.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CaseStudyTOC",
    ()=>CaseStudyTOC
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function CaseStudyTOC({ toc }) {
    _s();
    const [activeId, setActiveId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CaseStudyTOC.useEffect": ()=>{
            const observer = new IntersectionObserver({
                "CaseStudyTOC.useEffect": (entries)=>{
                    for (const entry of entries){
                        if (entry.isIntersecting) {
                            setActiveId(entry.target.id);
                        }
                    }
                }
            }["CaseStudyTOC.useEffect"], {
                rootMargin: "-80px 0px -60% 0px",
                threshold: 0
            });
            const headings = toc.map({
                "CaseStudyTOC.useEffect.headings": ({ id })=>document.getElementById(id)
            }["CaseStudyTOC.useEffect.headings"]).filter(Boolean);
            headings.forEach({
                "CaseStudyTOC.useEffect": (el)=>observer.observe(el)
            }["CaseStudyTOC.useEffect"]);
            return ({
                "CaseStudyTOC.useEffect": ()=>observer.disconnect()
            })["CaseStudyTOC.useEffect"];
        }
    }["CaseStudyTOC.useEffect"], [
        toc
    ]);
    if (toc.length === 0) return null;
    const handleClick = (e, id)=>{
        e.preventDefault();
        const el = document.getElementById(id);
        if (el) {
            // Respect prefers-reduced-motion
            const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            el.scrollIntoView({
                behavior: prefersReduced ? "auto" : "smooth",
                block: "start"
            });
            setActiveId(id);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        "aria-label": "Table of contents",
        className: "sticky top-24 self-start hidden xl:block",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-xs font-mono uppercase tracking-widest text-muted mb-4",
                children: "Contents"
            }, void 0, false, {
                fileName: "[project]/src/components/CaseStudyTOC.tsx",
                lineNumber: 52,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                className: "space-y-1",
                children: toc.map((entry)=>{
                    const isActive = activeId === entry.id;
                    const indent = entry.level === 3 ? "pl-3" : entry.level === 4 ? "pl-6" : "";
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: indent,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: `#${entry.id}`,
                            onClick: (e)=>handleClick(e, entry.id),
                            className: `
                  block text-sm py-1 border-l-2 pl-3 transition-all duration-200
                  ${isActive ? "border-accent text-foreground font-medium" : "border-transparent text-muted hover:text-foreground hover:border-border"}
                `,
                            children: entry.text
                        }, void 0, false, {
                            fileName: "[project]/src/components/CaseStudyTOC.tsx",
                            lineNumber: 62,
                            columnNumber: 15
                        }, this)
                    }, entry.id, false, {
                        fileName: "[project]/src/components/CaseStudyTOC.tsx",
                        lineNumber: 61,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/CaseStudyTOC.tsx",
                lineNumber: 55,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/CaseStudyTOC.tsx",
        lineNumber: 48,
        columnNumber: 5
    }, this);
}
_s(CaseStudyTOC, "E4vlR+Iv9SgfU0gy03ZDfO+IPVY=");
_c = CaseStudyTOC;
var _c;
__turbopack_context__.k.register(_c, "CaseStudyTOC");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_components_CaseStudyTOC_tsx_82163175._.js.map