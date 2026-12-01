export const id = 627;
export const ids = [627];
export const modules = {
  54608: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => GL
    });
    var pr = tr(54612),
      sr = tr(54658),
      Kr = tr(54663),
      Cr = tr(72),
      br = tr(88),
      kr = tr(54676),
      Sr = tr(54683),
      Rr = tr(6042),
      Nr = tr(54685),
      yr = tr(2207),
      qr = tr(54692),
      Br = tr(54704),
      ar = tr.n(Br),
      er = tr(54668),
      Zr = tr(54671),
      vr = tr(1548),
      wr = tr(39001),
      xr = tr(1378),
      jr = tr(3641),
      gr = tr(38227),
      cr = tr(1669),
      lr = tr(674),
      fr = tr(1387),
      ur = tr(54757),
      Hr = tr(54619),
      Er = tr(54622),
      Yr = tr(2237),
      Fr = tr(2704),
      ir = tr(33),
      nr = tr(1244);
    const Dr = 1e4,
      Tr = 250,
      Jr = 250;
    var Wr = tr(54641);
    const Pr = 50,
      or = 100;
    const Or = 2e3,
      Ar = Hr.F.define(),
      dr = Hr.F.define(),
      Ir = Hr.F.define();
    class Xr extends Er.p {
      constructor(rr, Lr, tr) {
        super(), this.colour = rr, this.playerName = Lr, this.showName = tr
      }
      toDOM() {
        const rr = document.createElement("span");
        rr.className = "cm-remote-cursor-wrapper", rr.style.borderLeftColor = this.colour;
        const Lr = document.createElement("span");
        if (Lr.className = "cm-remote-cursor", Lr.style.borderLeftColor = this.colour, rr.appendChild(Lr), this.showName) {
          const Lr = document.createElement("span");
          Lr.className = "cm-remote-cursor-name", Lr.style.backgroundColor = this.colour, Lr.textContent = this.playerName, rr.appendChild(Lr)
        }
        return rr
      }
      eq(rr) {
        return this.colour === rr.colour && this.playerName === rr.playerName && this.showName === rr.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function Mr(rr, Lr) {
      const tr = [],
        pr = [];
      for (const [, Cr] of rr) {
        const rr = Lr - Cr.lastMoved < Or;
        if (tr.push({
            pos: Cr.head,
            decoration: Er.d.widget({
              widget: new Xr(Cr.colour, Cr.playerName, rr),
              side: 1
            })
          }), Cr.anchor !== Cr.head) {
          const rr = Math.min(Cr.anchor, Cr.head),
            Lr = Math.max(Cr.anchor, Cr.head);
          pr.push({
            from: rr,
            to: Lr,
            decoration: Er.d.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${Cr.colour}33`
              }
            })
          })
        }
      }
      const sr = new Hr.w,
        Kr = [];
      for (const Cr of tr) Kr.push({
        bias: 1,
        deco: Cr.decoration,
        from: Cr.pos,
        to: Cr.pos
      });
      for (const Cr of pr) Kr.push({
        bias: 0,
        deco: Cr.decoration,
        from: Cr.from,
        to: Cr.to
      });
      Kr.sort(((rr, Lr) => rr.from - Lr.from || rr.deco.startSide - Lr.deco.startSide || rr.bias - Lr.bias));
      for (const Cr of Kr) sr.add(Cr.from, Cr.to, Cr.deco);
      return sr.finish()
    }
    const hr = Hr.I.define({
      create: () => ({
        cursors: new Map,
        fL: Er.d.none
      }),
      update(rr, Lr) {
        let tr = rr.cursors,
          pr = !1;
        if (Lr.docChanged) {
          const rr = new Map;
          for (const [pr, sr] of tr) rr.set(pr, {
            ...sr,
            anchor: Lr.changes.mapPos(sr.anchor, 1),
            head: Lr.changes.mapPos(sr.head, 1)
          });
          tr = rr, pr = !0
        }
        for (const sr of Lr.effects)
          if (sr.is(Ar)) {
            if (!Number.isInteger(sr.value.anchor) || !Number.isInteger(sr.value.head)) {
              console.warn(`Code Editor: ignored player ${sr.value.playerId}'s cursor at ${sr.value.anchor}-${sr.value.head}`);
              continue
            }
            const Kr = Lr.state.doc.length,
              Cr = {
                ...sr.value,
                anchor: Math.min(sr.value.anchor, Kr),
                head: Math.min(sr.value.head, Kr)
              };
            tr === rr.cursors && (tr = new Map(tr)), tr.set(Cr.playerId, Cr), pr = !0
          } else sr.is(dr) ? tr.has(sr.value) && (tr === rr.cursors && (tr = new Map(tr)), tr.delete(sr.value), pr = !0) : sr.is(Ir) && (pr = !0);
        return pr ? {
          cursors: tr,
          fL: Mr(tr, Date.now())
        } : rr
      },
      provide: rr => Er.j.fL.from(rr, (rr => rr.fL))
    });
    const mr = Hr.F.define(),
      Gr = Er.d.mark({
        class: "CodeInsertFlash"
      }),
      Qr = Hr.I.define({
        create: () => Er.d.none,
        update(rr, Lr) {
          let tr = rr.map(Lr.changes);
          for (const pr of Lr.effects) pr.is(mr) && (tr = pr.value ? Er.d.set(Gr.range(pr.value.from, pr.value.to)) : Er.d.none);
          return tr
        },
        provide: rr => Er.j.fL.from(rr)
      }),
      Vr = Hr.I.define({
        create: () => !1,
        update: (rr, Lr) => rr || void 0 !== Lr.annotation(Hr.L.userEvent) && !Lr.annotation(Hr.L.remote)
      }),
      zr = [Qr, Vr];

    function Ur(rr) {
      return rr.field(Vr)
    }
    const rL = 3e4;

    function LL(rr, Lr) {
      const tr = (0, Cr.useRef)(null);
      (0, Cr.useEffect)((() => {
        var rr;
        (null === (rr = tr.current) || void 0 === rr ? void 0 : rr.path) !== Lr && (tr.current = null)
      }), [Lr]);
      const pr = rr => {
        var pr;
        const sr = tr.current;
        if (null === rr || void 0 === rr || !rr.dom.isConnected || !sr || sr.path !== Lr) return;
        tr.current = null;
        const {
          eN: Cr
        } = sr;
        if (Cr && null !== Cr.text && performance.now() - Cr.at < rL) {
          const Lr = function(rr, Lr) {
            if (rr === Lr) return null;
            const tr = Math.min(rr.length, Lr.length);
            let pr = 0;
            for (; pr < tr && rr[pr] === Lr[pr];) pr++;
            let sr = 0;
            for (; sr < tr - pr && rr[rr.length - 1 - sr] === Lr[Lr.length - 1 - sr];) sr++;
            return {
              from: pr,
              to: rr.length - sr,
              insert: Lr.slice(pr, Lr.length - sr)
            }
          }(rr.state.doc.toString(), Cr.text);
          null !== Lr && rr.dispatch({
            changes: Lr,
            userEvent: Cr.placed ? "input" : void 0
          })
        }
        const {
          doc: br
        } = rr.state, kr = br.line(Math.min(Math.max(sr.line, 1), br.lines)), Sr = kr.from + Math.min(null !== (pr = sr.column) && void 0 !== pr ? pr : 0, kr.length);
        rr.dispatch({
          selection: {
            anchor: Sr
          },
          effects: Kr.d.scrollIntoView(Sr, {
            y: "center"
          }),
          userEvent: null !== Cr && void 0 !== Cr && Cr.placed ? "select" : void 0
        }), !1 !== (null === Cr || void 0 === Cr ? void 0 : Cr.focused) && rr.focus()
      };
      return (0, cr.d)("CodeEditorGoToLine", (Lr => {
        tr.current = Lr, pr(rr.current)
      })), (0, cr.d)("CodeEditorKeepEdits", (() => {
        const pr = rr.current;
        if (null === pr || !pr.dom.isConnected || null === Lr) return;
        const {
          doc: sr,
          selection: Kr
        } = pr.state, {
          head: Cr
        } = Kr.main, br = sr.lineAt(Cr), kr = {
          text: (0, ur.i)(pr.state).length > 0 ? sr.toString() : null,
          at: performance.now(),
          focused: pr.hasFocus,
          placed: Ur(pr.state)
        };
        tr.current = {
          path: Lr,
          line: br.number,
          column: Cr - br.from,
          eN: kr
        }
      })), rr => {
        var sr;
        const Kr = tr.current;
        !1 === (null === Kr || void 0 === Kr || null === (sr = Kr.eN) || void 0 === sr ? void 0 : sr.focused) && Kr.path === Lr || rr.focus(), pr(rr)
      }
    }
    var tL = tr(5427),
      pL = tr(1317);

    function sL(rr, Lr) {
      const {
        t: tr
      } = (0, pL.z)();
      (0, cr.d)("CodeEditorInsertText", (pr => {
        let {
          text: sr,
          focus: Kr
        } = pr;
        const Cr = rr.current,
          br = null !== Cr && void 0 !== Cr && Cr.dom.isConnected ? function(rr, Lr) {
            if (!Ur(rr)) return null;
            const {
              from: tr,
              to: pr
            } = rr.selection.main, sr = tr + Lr.length;
            return {
              changes: {
                from: tr,
                to: pr,
                insert: Lr
              },
              selection: {
                anchor: sr
              },
              effects: [Er.j.scrollIntoView(sr, {
                y: "center"
              }), mr.of({
                from: tr,
                to: sr
              })],
              userEvent: "input"
            }
          }(Cr.state, sr) : null;
        null !== Cr && null !== br ? (Cr.dispatch(br), Kr && Cr.focus(), setTimeout((() => {
          Cr.dom.isConnected && Cr.dispatch({
            effects: mr.of(null)
          })
        }), 1500)) : (0, tL.c)(sr).then((() => {
          Lr({
            message: tr("codeEditorWorld:pickCopied", {
              coords: sr
            }),
            type: "success"
          })
        }), (rr => {
          console.error("Pick could not copy the coordinates", rr), Lr({
            message: tr("codeEditorWorld:pickPlaceCursor", {
              coords: sr
            }),
            type: "warning"
          })
        }))
      }))
    }
    var KL = tr(54656);
    const CL = "#e45649",
      bL = "#383a42",
      kL = "#696c77",
      SL = "#986801",
      RL = "#e5e5e6",
      NL = "#fafafa",
      yL = "#eaeaeb",
      qL = "#526fff",
      BL = Er.j.theme({
        "&": {
          color: bL,
          backgroundColor: NL
        },
        ".cm-content": {
          caretColor: qL
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: qL
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: bL
        },
        ".cm-panels.cm-panels-top": {
          borderBottom: "2px solid #d4d4d6"
        },
        ".cm-panels.cm-panels-bottom": {
          borderTop: "2px solid #d4d4d6"
        },
        ".cm-searchMatch": {
          backgroundColor: "#72a1ff40",
          outline: "1px solid #457dff"
        },
        ".cm-searchMatch.cm-searchMatch-selected": {
          backgroundColor: "#6199ff2f"
        },
        ".cm-activeLine": {
          backgroundColor: "#383a420a"
        },
        ".cm-selectionMatch": {
          backgroundColor: "#50a14f26"
        },
        "&.cm-focused .cm-matchingBracket, &.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#4078f233"
        },
        ".cm-gutters": {
          backgroundColor: NL,
          color: kL,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: RL
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: yL
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: yL,
          borderBottomColor: yL
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: RL,
            color: bL
          }
        }
      }, {
        dark: !1
      }),
      aL = Wr.d.define([{
        tag: KL.k.keyword,
        color: "#a626a4"
      }, {
        tag: [KL.k.name, KL.k.deleted, KL.k.character, KL.k.propertyName, KL.k.macroName],
        color: CL
      }, {
        tag: [KL.k.function(KL.k.variableName), KL.k.labelName],
        color: "#4078f2"
      }, {
        tag: [KL.k.color, KL.k.constant(KL.k.name), KL.k.standard(KL.k.name)],
        color: SL
      }, {
        tag: [KL.k.definition(KL.k.name), KL.k.separator],
        color: bL
      }, {
        tag: [KL.k.typeName, KL.k.className, KL.k.number, KL.k.changed, KL.k.annotation, KL.k.modifier, KL.k.self, KL.k.namespace],
        color: "#c18401"
      }, {
        tag: [KL.k.operator, KL.k.operatorKeyword, KL.k.url, KL.k.escape, KL.k.regexp, KL.k.link, KL.k.special(KL.k.string)],
        color: "#0184bc"
      }, {
        tag: [KL.k.meta, KL.k.comment],
        color: kL
      }, {
        tag: KL.k.strong,
        fontWeight: "bold"
      }, {
        tag: KL.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: KL.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: KL.k.link,
        color: kL,
        textDecoration: "underline"
      }, {
        tag: KL.k.heading,
        fontWeight: "bold",
        color: CL
      }, {
        tag: [KL.k.atom, KL.k.bool, KL.k.special(KL.k.variableName)],
        color: SL
      }, {
        tag: [KL.k.processingInstruction, KL.k.string, KL.k.inserted],
        color: "#50a14f"
      }, {
        tag: KL.k.invalid,
        color: "#000000"
      }]),
      eL = [BL, (0, Wr.hb)(aL)];
    var ZL = tr(39086),
      vL = tr(54762);
    const wL = Kr.h.define(),
      xL = Kr.k.define({
        create: () => !1,
        update(rr, Lr) {
          for (const tr of Lr.effects) tr.is(wL) && (rr = tr.value);
          return rr
        }
      }),
      jL = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function gL(rr, Lr) {
      return [xL, Kr.n.fromClass(class {
        constructor(rr) {
          this.view = rr, this.onDown = rr => {
            const Lr = rr.target instanceof Element && null !== rr.target.closest(".cm-tooltip");
            0 !== rr.button || Lr || this.view.state.field(xL) || this.view.dispatch({
              effects: wL.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(xL) && this.view.dispatch({
              effects: wL.of(!1)
            })
          }, rr.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), Kr.v.compute(["selection", xL], (tr => function(rr, Lr, tr) {
        const pr = rr.selection.main;
        return pr.empty || rr.field(xL) || rr.sliceDoc(pr.from, pr.to).trim().length < 2 ? null : {
          pos: pr.from,
          above: !0,
          create: rr => {
            const pr = document.createElement("div");
            pr.className = "CodeSelectionActions", pr.setAttribute("role", "toolbar"), pr.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: sr,
                label: Kr
              }
              of jL) {
              if (!tr && "explain" !== sr) continue;
              const Cr = document.createElement("button");
              Cr.type = "button", Cr.textContent = Kr, "change" !== sr && (Cr.title = vL.e, Cr.dataset.asksAi = "true"), Cr.addEventListener("mousedown", (rr => {
                rr.preventDefault()
              })), Cr.addEventListener("click", (() => {
                const tr = rr.state.selection.main;
                if (tr.empty) return;
                const pr = {
                  action: sr,
                  path: Lr,
                  fromLine: rr.state.doc.lineAt(tr.from).number,
                  toLine: rr.state.doc.lineAt(tr.to > tr.from && rr.state.doc.lineAt(tr.to).from === tr.to ? tr.to - 1 : tr.to).number,
                  text: rr.state.sliceDoc(tr.from, tr.to)
                };
                ir.l.qN("WorldCodeAiSelection", pr), rr.dispatch({
                  selection: {
                    anchor: tr.to
                  }
                })
              })), pr.appendChild(Cr)
            }
            return {
              dom: pr
            }
          }
        }
      }(tr, rr, Lr)))]
    }

    function cL(rr, Lr, tr) {
      const pr = tr || "\n",
        sr = rr.getSourceFile(Lr);
      (null === sr || void 0 === sr ? void 0 : sr.text) !== pr && (sr && rr.deleteFile(Lr), rr.createFile(Lr, pr))
    }
    const lL = new WeakMap;

    function fL(rr, Lr) {
      let tr;
      const pr = new Map;
      return sr => {
        var Kr, Cr, br;
        null === (Kr = tr) || void 0 === Kr || Kr.disconnect(), tr = new HL;
        const kr = tr.whenVisible,
          Sr = rr.languageService.getCompletionsAtPosition(Lr, sr.pos, {}),
          Rr = rr.getSourceFile(Lr);
        if (!Sr) return {
          from: sr.pos,
          options: []
        };
        let Nr = null !== (Cr = null === (br = Sr.optionalReplacementSpan) || void 0 === br ? void 0 : br.start) && void 0 !== Cr ? Cr : sr.pos;
        if (!Sr.optionalReplacementSpan) {
          const rr = sr.state.doc.sliceString(0, sr.pos);
          for (; Nr > 0 && /[\w$]/.test(rr[Nr - 1]);) Nr--
        }
        const yr = Sr.entries.filter((rr => rr.kind !== ar().ScriptElementKind.warning));
        return {
          from: Nr,
          options: yr.map((tr => {
            var Kr, Cr, br, Sr;
            const yr = null !== (Kr = null === (Cr = tr.replacementSpan) || void 0 === Cr ? void 0 : Cr.start) && void 0 !== Kr ? Kr : Nr,
              qr = tr.replacementSpan ? tr.replacementSpan.start + tr.replacementSpan.length : sr.pos,
              Br = null !== (br = tr.insertText) && void 0 !== br ? br : tr.name;
            let er;
            const Zr = () => (er || rr.getSourceFile(Lr) !== Rr || (er = rr.languageService.getCompletionEntryDetails(Lr, sr.pos, tr.name, {}, tr.source, {}, tr.data)), er),
              vr = {
                label: tr.name,
                info: () => {
                  var rr;
                  const Lr = ar().displayPartsToString(null === (rr = Zr()) || void 0 === rr ? void 0 : rr.documentation);
                  return Lr ? document.createTextNode(Lr) : null
                },
                apply: rr => {
                  rr.dispatch({
                    changes: {
                      from: yr,
                      to: qr,
                      insert: Br
                    },
                    selection: {
                      anchor: yr + Br.length
                    }
                  })
                }
              };
            return lL.set(vr, {
              details: Zr,
              whenVisible: kr,
              knownType: pr,
              typeKey: `${tr.name}\0${null!==(Sr=tr.source)&&void 0!==Sr?Sr:""}`
            }), vr
          }))
        }
      }
    }
    const uL = {
      position: 80,
      render(rr) {
        const Lr = lL.get(rr);
        if (!Lr) return null;
        const tr = document.createElement("span");
        return tr.className = "cm-completionDetail", tr.textContent = Lr.knownType.get(Lr.typeKey) || "\xa0", Lr.whenVisible(tr, (() => {
          const rr = Lr.details();
          if (rr) {
            const pr = ar().displayPartsToString(rr.displayParts);
            Lr.knownType.set(Lr.typeKey, pr), tr.textContent = pr || "\xa0"
          }
        })), tr
      }
    };
    class HL {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((rr => {
          for (const pr of rr) {
            var Lr, tr;
            if (pr.isIntersecting) null === (Lr = this.observer) || void 0 === Lr || Lr.unobserve(pr.target), null === (tr = this.callbacks.get(pr.target)) || void 0 === tr || tr()
          }
        })), this.whenVisible = (rr, Lr) => {
          this.observer ? (this.callbacks.set(rr, Lr), this.observer.observe(rr)) : Lr()
        }
      }
      disconnect() {
        var rr;
        null === (rr = this.observer) || void 0 === rr || rr.disconnect()
      }
    }
    var EL = tr(1423);
    const YL = new Set(["(", "{", "[", "<"]),
      FL = new Set([")", "}", "]", ">"]),
      iL = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function nL(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function tr(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pr = [];
        for (const sr of rr) {
          let rr;
          rr = "punctuation" === sr.kind ? iL.text : "parameterName" === sr.kind ? iL.parameterName : Lr, pr.push({
            str: sr.text,
            style: {
              color: rr,
              opacity: tr ? .5 : void 0
            }
          })
        }
        return pr
      }
      const pr = [];
      if (pr.push(...tr(rr.prefixDisplayParts, iL.text)), rr.parameters.length > 0) {
        pr.push("\n");
        for (let sr = 0; sr < rr.parameters.length; sr++) {
          const Kr = rr.parameters[sr];
          pr.push("\t"), pr.push(...tr(Kr.displayParts, iL.parameter, null !== Lr && sr !== Lr)), pr.push("\n")
        }
      }
      return pr.push(...tr(rr.suffixDisplayParts, iL.suffix)), rr.documentation && (pr.push("\n\n"), pr.push(...tr(rr.documentation, iL.docs))), pr
    }
    var DL = function(rr) {
      return rr[rr.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", rr[rr.DuplicateIdentifier = 2300] = "DuplicateIdentifier", rr
    }(DL || {});
    const TL = new Set([DL.DuplicateIdentifier]),
      JL = new Set([DL.VariableDefinedElsewhere]),
      WL = new Set([]),
      PL = "/index.js";

    function oL(rr) {
      return "/" + rr
    }

    function OL(rr) {
      return !!rr && ((0, jr.s)(rr) || (0, jr.q)(rr))
    }

    function AL(rr, Lr, tr) {
      return () => {
        let pr = [...Lr.languageService.getSemanticDiagnostics(tr), ...Lr.languageService.getSyntacticDiagnostics(tr)];
        return pr = pr.filter((rr => !(0, lr.R)(rr.start) && !(0, lr.R)(rr.length) && !TL.has(rr.code))), rr || (pr = pr.filter((rr => !JL.has(rr.code)))), pr.map((rr => ({
          from: rr.start,
          to: rr.start + rr.length,
          message: "string" === typeof rr.messageText ? rr.messageText : rr.messageText.messageText,
          severity: WL.has(rr.code) ? "warning" : "error"
        })))
      }
    }

    function dL(rr) {
      return Lr => {
        const tr = document.createElement("div");
        tr.className = "CodeEditorTooltip";
        let pr = !1;
        return queueMicrotask((() => {
          pr || (br.render((0, EL.jsx)(yr.c, {
            text: rr
          }), tr), Lr.requestMeasure())
        })), {
          dom: tr,
          destroy() {
            pr = !0, queueMicrotask((() => {
              br.unmountComponentAtNode(tr)
            }))
          }
        }
      }
    }

    function IL(rr, Lr, tr) {
      return pr => {
        var sr;
        if (!Lr) return [];
        const Kr = null === (sr = pr.selection.Ye[0]) || void 0 === sr ? void 0 : sr.head;
        if (void 0 === Kr) return [];
        const Cr = rr.languageService.getSignatureHelpItems(tr, Kr, {});
        if (!Cr || !Cr.items.length) return [];
        const br = Cr.applicableSpan.start - Cr.items[0].prefixDisplayParts.map((rr => rr.text)).join("").length,
          kr = Cr.applicableSpan.start,
          Sr = pr.doc.lineAt(Kr),
          Rr = Sr.from,
          Nr = Math.min(Sr.to, Kr);
        let yr, qr;
        return br < Rr ? (yr = Rr, qr = Nr) : (yr = br, qr = kr), [{
          pos: yr,
          end: qr,
          above: !1,
          create: dL(nL(Cr.items[0], Cr.argumentIndex))
        }]
      }
    }

    function XL(rr, Lr) {
      return (tr, pr, sr) => {
        const Kr = rr.languageService.getQuickInfoAtPosition(Lr, pr);
        if (!Kr) return [];
        const Cr = Kr.textSpan.start,
          br = Kr.textSpan.start + Kr.textSpan.length;
        if (pr < Cr || pr >= br) return [];
        if (Kr.kind === ar().ScriptElementKind.memberFunctionElement || Kr.kind === ar().ScriptElementKind.variableElement && "declare" === Kr.kindModifiers) {
          const rr = Kr.displayParts.findIndex((rr => "space" === rr.kind)); - 1 !== rr && (Kr.displayParts = Kr.displayParts.slice(rr));
          const Lr = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            tr = Kr.displayParts.findIndex((rr => "punctuation" === rr.kind && "(" === rr.text)); - 1 !== tr && (Lr.prefixDisplayParts = Kr.displayParts.slice(0, tr + 1), Kr.displayParts = Kr.displayParts.slice(tr + 1));
          const pr = Kr.displayParts.findLastIndex((rr => "punctuation" === rr.kind && ")" === rr.text)); - 1 !== pr && (Lr.suffixDisplayParts = Kr.displayParts.slice(pr), Kr.displayParts = Kr.displayParts.slice(0, pr));
          let sr = 0,
            kr = [];
          for (const Cr of Kr.displayParts)
            if (YL.has(Cr.text) ? sr++ : FL.has(Cr.text) && sr--, "lineBreak" !== Cr.kind) {
              if ("space" === Cr.kind) {
                if (0 === kr.length) continue;
                kr.push({
                  kind: "space",
                  text: " "
                })
              } else kr.push(Cr);
              0 === sr && "," === Cr.text && (Lr.parameters.push({
                displayParts: kr
              }), kr = [])
            } return kr.length > 0 && Lr.parameters.push({
            displayParts: kr
          }), Lr.documentation = Kr.documentation, [{
            pos: Cr,
            end: br,
            above: !0,
            create: dL(nL(Lr))
          }]
        }
        const kr = [];
        for (const rr of Kr.displayParts) kr.push({
          str: rr.text,
          style: {
            color: iL.text
          }
        });
        if (Kr.documentation) {
          kr.push("\n\n");
          for (const rr of Kr.documentation) kr.push({
            str: rr.text,
            style: {
              color: iL.docs
            }
          })
        }
        return [{
          pos: Cr,
          end: br,
          above: !0,
          create: dL(kr)
        }]
      }
    }
    const ML = {
      indentSize: 4,
      tabSize: 4,
      newLineCharacter: "\n",
      convertTabsToSpaces: !0,
      insertSpaceAfterCommaDelimiter: !0,
      insertSpaceAfterSemicolonInForStatements: !0,
      insertSpaceBeforeAndAfterBinaryOperators: !0,
      insertSpaceAfterKeywordsInControlFlowStatements: !0,
      insertSpaceAfterFunctionKeywordForAnonymousFunctions: !0,
      insertSpaceBeforeFunctionParenthesis: !1,
      insertSpaceAfterOpeningAndBeforeClosingNonemptyParenthesis: !1,
      insertSpaceAfterOpeningAndBeforeClosingNonemptyBrackets: !1,
      insertSpaceAfterOpeningAndBeforeClosingNonemptyBraces: !0,
      insertSpaceAfterOpeningAndBeforeClosingTemplateStringBraces: !1,
      insertSpaceAfterOpeningAndBeforeClosingJsxExpressionBraces: !1,
      insertSpaceAfterTypeAssertion: !1,
      placeOpenBraceOnNewLineForFunctions: !1,
      placeOpenBraceOnNewLineForControlBlocks: !1,
      semicolons: ar().SemicolonPreference.Insert
    };
    const hL = Kr.h.define(),
      mL = {
        lineNumbers: !0,
        tabSize: 4
      };

    function GL(rr) {
      let {
        isLobbyCode: Lr,
        code: tr,
        onChange: br,
        canEditCode: yr,
        setTemporaryMessage: Br,
        close: lr,
        showTooltips: Xr,
        lightMode: Mr,
        collabState: mr,
        onRemoteDocChange: Gr,
        files: Qr,
        activePath: Vr,
        pluginName: Ur,
        pluginFile: rL,
        pluginSource: tL,
        setActiveDocReplacer: pL,
        showAiHints: KL,
        canAiChangeCode: CL = yr
      } = rr;
      const [bL, kL] = (0, Cr.useState)(null), SL = null === mr || void 0 === mr ? void 0 : mr.version, RL = null === mr || void 0 === mr ? void 0 : mr.clientID, NL = (0, Cr.useRef)({
        isLobbyCode: Lr,
        files: Qr,
        code: tr,
        activePath: Vr
      }), yL = (0, Cr.useRef)(Gr);
      yL.current = Gr;
      const qL = (0, Cr.useRef)(null),
        BL = (0, Cr.useRef)(mr);
      BL.current = mr;
      const aL = (0, Cr.useRef)(null),
        vL = (0, Cr.useRef)(null),
        wL = (0, Cr.useRef)(null),
        xL = (0, Cr.useRef)(lr);
      xL.current = lr;
      const jL = (0, Cr.useRef)(tr);
      jL.current = tr;
      const lL = (0, Cr.useRef)(tL);
      lL.current = tL;
      const HL = function(rr, Lr, tr, pr) {
        return tr ? `/plugin-preview/${tr}/${null!==pr&&void 0!==pr?pr:"index.ts"}` : rr ? oL(null !== Lr && void 0 !== Lr ? Lr : xr.k) : PL
      }(Lr, Vr, Ur, rL);
      (0, Cr.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: rr,
            files: Lr,
            code: tr,
            activePath: pr
          } = NL.current, sr = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: ar().ModuleKind.ESNext,
            moduleResolution: ar().ModuleResolutionKind.Bundler,
            target: ar().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(wr.f).map((rr => [rr.specifier, [rr.typesVfsPath]])))
            }
          }, Kr = new Map, Cr = [];
          if (rr) {
            const rr = null !== Lr && void 0 !== Lr ? Lr : {
              [xr.k]: tr || "\n"
            };
            for (const [Lr, tr] of Object.entries(rr)) {
              const rr = oL(Lr);
              Kr.set(rr, tr || "\n"), Cr.push(rr)
            }
            const sr = oL(null !== pr && void 0 !== pr ? pr : xr.k);
            Kr.has(sr) ? Kr.set(sr, tr || "\n") : (Kr.set(sr, tr || "\n"), Cr.push(sr)), Kr.set("/node_modules/@bloxd/index.d.ts", Rr.default), Cr.push("/node_modules/@bloxd/index.d.ts");
            for (const Lr of Object.values(wr.f)) {
              Kr.set(Lr.typesVfsPath, Lr.types), Cr.push(Lr.typesVfsPath);
              for (const [rr, tr] of Object.entries(Lr.files)) {
                const pr = `/plugin-preview/${Lr.name}/${rr}`;
                Kr.set(pr, tr || "\n"), Cr.push(pr)
              }
            }
          } else Kr.set(PL, tr || "\n"), Cr.push(PL);
          Kr.set("/globals.d.ts", rr ? Sr.b : kr.c), Kr.set("/lib.d.ts", Nr.e), Cr.push("/globals.d.ts", "/lib.d.ts");
          const br = qr.d(Kr),
            yr = qr.h(br, Cr, ar(), sr);
          kL({
            nN: yr,
            fsMap: Kr
          })
        }()
      }), []), (0, Cr.useEffect)((() => {
        var rr, pr;
        if (!bL || !Lr) return;
        const {
          nN: sr,
          fsMap: Kr
        } = bL;
        if (function(rr, Lr, tr) {
            const pr = new Set;
            for (const [sr, Kr] of Object.entries(tr)) {
              const tr = oL(sr);
              pr.add(tr);
              const Cr = Kr || "\n";
              Lr.get(tr) !== Cr && (Lr.set(tr, Cr), cL(rr, tr, Cr))
            }
            for (const sr of [...Lr.keys()]) "/globals.d.ts" === sr || "/lib.d.ts" === sr || sr.startsWith("/node_modules/") || sr.startsWith("/plugin-preview/") || pr.has(sr) || (Lr.delete(sr), rr.getSourceFile(sr) && rr.deleteFile(sr))
          }(sr, Kr, null !== Qr && void 0 !== Qr ? Qr : {
            [xr.k]: tr || "\n"
          }), Ur) return void cL(sr, HL, tL || "\n");
        const Cr = null !== (rr = null === (pr = qL.current) || void 0 === pr ? void 0 : pr.state.doc.toString()) && void 0 !== rr ? rr : tr;
        cL(sr, HL, Cr || "\n")
      }), [Qr, Vr, bL, Ur, tL, HL, tr, Lr]), (0, Cr.useEffect)((() => {
        if (!bL) return;
        const {
          nN: rr
        } = bL;
        cL(rr, HL, (Ur ? tL : tr) || "\n")
      }), [tr, Ur, tL, HL, bL]), (0, Cr.useEffect)((() => () => {
        vL.current && (vL.current(), vL.current = null)
      }), []), (0, Cr.useEffect)((() => (pL(((rr, Lr) => {
        if (Ur) return !1;
        const tr = qL.current,
          pr = BL.current,
          sr = pr ? (0, jr.D)(pr.docKey) : null;
        if (!tr || !pr || aL.current !== pr.clientID || rr !== sr) return !1;
        const Kr = tr.state.doc.toString();
        return Kr !== Lr && tr.dispatch({
          changes: {
            from: 0,
            to: Kr.length,
            insert: Lr
          }
        }), !0
      })), () => {
        qL.current = null, aL.current = null, pL(null)
      })), [pL, Ur]);
      const YL = Lr ? Ur ? null : null !== Vr && void 0 !== Vr ? Vr : xr.k : ZL.b,
        FL = LL(qL, YL);
      sL(qL, Br), (0, cr.d)("FormatCode", (() => {
        if (!bL || !qL.current || Ur) return;
        const {
          nN: rr,
          fsMap: tr
        } = bL, pr = rr.getSourceFile(HL).getFullText();
        let sr = 0;
        if (Lr && Qr)
          for (const [Lr, br] of Object.entries(Qr)) Lr !== (null !== Vr && void 0 !== Vr ? Vr : xr.k) && (sr += br.length);
        const Kr = function(rr, Lr, tr, pr, sr) {
          const Kr = rr.languageService.getFormattingEditsForDocument(pr, ML);
          if (!Kr.length) return fr.b.error("Code is already formatted.");
          Kr.sort(((rr, Lr) => Lr.span.start - rr.span.start));
          let Cr = rr.getSourceFile(pr).getFullText();
          for (const br of Kr) Cr = Cr.slice(0, br.span.start) + br.mC + Cr.slice(br.span.start + br.span.length);
          return Cr !== (tr ? (0, gr.o)(Cr, sr) : (0, gr.m)(Cr)) ? fr.b.error("Formatting the code will go beyond the character limit.") : fr.b.value(Cr)
        }(rr, 0, Lr, HL, sr);
        if (Kr.isError()) return void Br({
          message: Kr.asError().message,
          type: "warning"
        });
        const Cr = Kr.getValue();
        Cr && (qL.current.dispatch({
          changes: {
            from: 0,
            to: pr.length,
            insert: Cr
          },
          selection: {
            anchor: Cr.length
          }
        }), cL(rr, HL, Cr), br(Cr))
      }));
      const iL = (0, Cr.useMemo)((() => {
        if (!bL) return [];
        const {
          nN: rr,
          fsMap: tr
        } = bL;
        ! function(rr, Lr, tr, pr) {
          if (rr.getSourceFile(tr)) return;
          const sr = pr || "\n";
          Lr.set(tr, sr), rr.createFile(tr, sr)
        }(rr, tr, HL, (Ur ? lL.current : jL.current) || "\n");
        const Cr = Lr && OL(Ur ? null !== rL && void 0 !== rL ? rL : "index.ts" : Vr),
          br = [(0, sr.d)({
            jsx: !1,
            typescript: Cr
          }), Kr.f.highest(Kr.d.domEventHandlers({
            keydown: rr => "Escape" === rr.key ? (xL.current(), rr.stopPropagation(), !0) : (rr.stopPropagation(), !1)
          })), (0, pr.d)({
            override: [fL(rr, HL)],
            addToOptions: [uL]
          }), Er.n.fromClass(class {
            constructor(rr) {
              this.view = rr, this.timeout = null, this.scheduleParse()
            }
            update(rr) {
              (rr.docChanged || rr.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const rr = this.view.viewport.to;
                (0, Wr.kb)(this.view.state, rr) || (0, Wr.L)(this.view, rr, Pr) || this.scheduleParse()
              }), or))
            }
          }), ...zr, Kr.d.lineWrapping, Kr.k.define({
            create: IL(rr, Xr, HL),
            update(Lr, tr) {
              const pr = tr.effects.some((rr => rr.is(hL)));
              return tr.docChanged || tr.selection || pr ? (cL(rr, HL, tr.state.doc.toString()), IL(rr, Xr, HL)(tr.state)) : Lr
            },
            provide: rr => Kr.v.computeN([rr], (Lr => Lr.field(rr)))
          }), (0, Kr.s)(XL(rr, HL)), (0, Zr.h)(AL(Lr, rr, HL)), Kr.n.fromClass(class {
            constructor(rr) {
              this.view = rr, this.searchPanel = null
            }
            update(rr) {
              const Lr = rr.view.dom.querySelector(".cm-search");
              if (Lr !== this.searchPanel) {
                if (this.searchPanel = Lr, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (rr => {
                  "Escape" === rr.key && (0, er.c)(this.view), rr.stopPropagation()
                }))
              }
            }
          })];
        KL && !Ur && br.push(gL(Lr ? null !== Vr && void 0 !== Vr ? Vr : xr.k : ZL.b, CL));
        const kr = BL.current;
        if (kr && !Ur) {
          br.push(... function(rr, Lr, tr, pr, sr) {
            let Kr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const Cr = (0, jr.D)(tr),
              br = Er.n.fromClass(class {
                constructor(rr) {
                  this.view = rr, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = ir.l.subscribe("codeCollab", (rr => {
                    rr.docKey === Cr && rr.type === jr.g.Updates && (rr.updates ? this.applyUpdates(rr.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(rr) {
                  const Lr = JSON.parse(rr).map((rr => ({
                    clientID: rr.clientID,
                    changes: Hr.ChangeSet.fromJSON(rr.changes)
                  })));
                  Lr.length > 0 && (this.view.dispatch((0, ur.g)(this.view.state, Lr)), sr && sr(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(rr) {
                  Kr && (rr.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const rr = (0, ur.i)(this.view.state);
                  if (this.pushing || !rr.length) return;
                  const Lr = Date.now() - this.lastPushTime;
                  if (Lr < Jr) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), Jr - Lr)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), Dr);
                  const tr = (0, ur.e)(this.view.state),
                    sr = rr.map((rr => ({
                      clientID: rr.clientID,
                      changes: rr.changes.toJSON()
                    }))),
                    Kr = JSON.stringify(sr);
                  Kr.length <= jr.k ? Yr.gameBridge.send("sendCodeCollab", {
                    BK: jr.c.Push,
                    aK: Cr,
                    eK: tr,
                    wK: Kr
                  }) : (0, nr.postJsonWithMetricsCookiesAndJsonResponse)(`${pr.gsUrl}/code/collab-push`, Fr.p["collab-push"].toBuffer({
                    gameNameWithVariation: pr.gameNameWithVariation,
                    lobbyName: pr.lobbyName,
                    docKey: Cr,
                    version: tr,
                    updates: Kr
                  }), {
                    retries: 0
                  }).catch((rr => {
                    console.error("[CodeCollab] HTTP push failed", rr)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const rr = (0, ur.e)(this.view.state);
                  (0, nr.postJsonWithMetricsCookiesAndJsonResponse)(`${pr.gsUrl}/code/collab-pull`, Fr.p["collab-pull"].toBuffer({
                    gameNameWithVariation: pr.gameNameWithVariation,
                    lobbyName: pr.lobbyName,
                    docKey: Cr,
                    fromVersion: rr
                  }), {
                    retries: 1
                  }).then((rr => {
                    this.destroyed || (rr.fullDoc ? ir.l.qN("codeCollabRejoin", {
                      docKey: Cr,
                      doc: rr.fullDoc,
                      version: rr.version
                    }) : this.applyUpdates(rr.updates))
                  })).catch((rr => {
                    console.error("[CodeCollab] Pull failed", rr)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const rr = Date.now();
                  if (rr - this.lastCursorSent < Tr) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), Tr)));
                  this.lastCursorSent = rr;
                  const Lr = this.view.state.selection.main;
                  Yr.gameBridge.send("sendCodeCollab", {
                    BK: jr.c.Cursor,
                    aK: Cr,
                    cK: Lr.anchor,
                    lK: Lr.head
                  })
                }
                destroy() {
                  this.destroyed = !0, ir.l.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, ur.b)({
              startVersion: rr,
              clientID: Lr
            }), br]
          }(SL, RL, kr.docKey, kr.httpConfig, (rr => {
            var Lr;
            null === (Lr = yL.current) || void 0 === Lr || Lr.call(yL, rr)
          }), yr));
          const rr = function(rr, Lr) {
            const tr = (0, jr.D)(rr);
            return {
              extensions: [hr],
              connect(rr) {
                if (Lr) {
                  const tr = Lr.map((rr => Ar.of({
                    playerId: rr.playerId,
                    playerName: rr.playerName,
                    colour: rr.colour,
                    anchor: rr.anchor,
                    head: rr.head,
                    lastMoved: Date.now()
                  })));
                  tr.length > 0 && rr.dispatch({
                    effects: tr
                  })
                }
                const pr = ir.l.subscribe("codeCollab", (Lr => {
                    if (Lr.docKey === tr)
                      if (Lr.type === jr.g.RemoteCursor) rr.dispatch({
                        effects: Ar.of({
                          playerId: Lr.playerId,
                          playerName: Lr.playerName,
                          colour: Lr.colour,
                          anchor: Lr.anchor,
                          head: Lr.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (Lr.type === jr.g.Presence) {
                      const tr = JSON.parse(Lr.peers),
                        pr = new Set(tr.map((rr => rr.playerId))),
                        sr = rr.state.field(hr),
                        Kr = [];
                      for (const [rr] of sr.cursors) pr.has(rr) || Kr.push(dr.of(rr));
                      Kr.length > 0 && rr.dispatch({
                        effects: Kr
                      })
                    }
                  })),
                  sr = setInterval((() => {
                    rr.dom.isConnected ? rr.dispatch({
                      effects: Ir.of(Date.now())
                    }) : clearInterval(sr)
                  }), Or);
                return () => {
                  ir.l.unsubscribe(pr), clearInterval(sr)
                }
              }
            }
          }(kr.docKey, kr.existingCursors);
          br.push(...rr.extensions), wL.current = rr.connect
        } else wL.current = null;
        return br
      }), [Lr, bL, Xr, SL, RL, HL, Vr, Ur, rL, yr, KL, CL]);
      if (!bL || !mr && !Ur) return (0, EL.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, EL.jsx)(vr.e, {})
      });
      const nL = Ur ? `plugin-${Ur}-${null!==rL&&void 0!==rL?rL:"index.ts"}` : mr ? `collab-${mr.clientID}` : `local-${Lr}`;
      return (0, EL.jsx)(Kr.p, {
        value: Ur ? null !== tL && void 0 !== tL ? tL : "" : tr,
        onChange: br,
        extensions: iL,
        className: "CodeEditorContent",
        theme: Mr ? eL : "dark",
        editable: yr && !Ur,
        basicSetup: mL,
        onCreateEditor: rr => {
          var Lr;
          qL.current = rr, aL.current = null !== (Lr = null === mr || void 0 === mr ? void 0 : mr.clientID) && void 0 !== Lr ? Lr : null, FL(rr), vL.current && vL.current(), wL.current && (vL.current = wL.current(rr))
        }
      }, nL)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);