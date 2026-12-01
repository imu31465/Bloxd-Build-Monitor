export const id = 616;
export const ids = [616];
export const modules = {
  54685: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => wH
    });
    var rx = Ox(54693),
      Kx = Ox(54738),
      hx = Ox(54745),
      cx = Ox(64),
      Jx = Ox(83),
      tx = Ox(54761),
      Sx = Ox(54768),
      Dx = Ox(5919),
      ox = Ox(54775),
      ix = Ox(2290),
      Xx = Ox(54783),
      Ix = Ox(54795),
      jx = Ox.n(Ix),
      Nx = Ox(54750),
      Ax = Ox(54753),
      fx = Ox(1636),
      Tx = Ox(39194),
      ax = Ox(1419),
      Px = Ox(3629),
      zx = Ox(38383),
      Wx = Ox(1770),
      Yx = Ox(730),
      Fx = Ox(1422),
      ux = Ox(54844),
      dx = Ox(54696),
      Gx = Ox(54700),
      bx = Ox(2318),
      Mx = Ox(2760),
      Qx = Ox(21),
      mx = Ox(1294);
    const sx = 1e4,
      nx = 250,
      lx = 250;
    var ex = Ox(54713);
    const px = 50,
      Ex = 100;
    const Rx = 2e3,
      Ux = dx.y.define(),
      qx = dx.y.define(),
      Lx = dx.y.define();
    class Vx extends Gx.t {
      constructor(xx, Hx, Ox) {
        super(), this.colour = xx, this.playerName = Hx, this.showName = Ox
      }
      toDOM() {
        const xx = document.createElement("span");
        xx.className = "cm-remote-cursor-wrapper", xx.style.borderLeftColor = this.colour;
        const Hx = document.createElement("span");
        if (Hx.className = "cm-remote-cursor", Hx.style.borderLeftColor = this.colour, xx.appendChild(Hx), this.showName) {
          const Hx = document.createElement("span");
          Hx.className = "cm-remote-cursor-name", Hx.style.backgroundColor = this.colour, Hx.textContent = this.playerName, xx.appendChild(Hx)
        }
        return xx
      }
      eq(xx) {
        return this.colour === xx.colour && this.playerName === xx.playerName && this.showName === xx.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function wx(xx, Hx) {
      const Ox = [],
        rx = [];
      for (const [, cx] of xx) {
        const xx = Hx - cx.lastMoved < Rx;
        if (Ox.push({
            pos: cx.head,
            decoration: Gx.d.widget({
              widget: new Vx(cx.colour, cx.playerName, xx),
              side: 1
            })
          }), cx.anchor !== cx.head) {
          const xx = Math.min(cx.anchor, cx.head),
            Hx = Math.max(cx.anchor, cx.head);
          rx.push({
            from: xx,
            to: Hx,
            decoration: Gx.d.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${cx.colour}33`
              }
            })
          })
        }
      }
      const Kx = new dx.s,
        hx = [];
      for (const cx of Ox) hx.push({
        bias: 1,
        deco: cx.decoration,
        from: cx.pos,
        to: cx.pos
      });
      for (const cx of rx) hx.push({
        bias: 0,
        deco: cx.decoration,
        from: cx.from,
        to: cx.to
      });
      hx.sort(((xx, Hx) => xx.from - Hx.from || xx.deco.startSide - Hx.deco.startSide || xx.bias - Hx.bias));
      for (const cx of hx) Kx.add(cx.from, cx.to, cx.deco);
      return Kx.finish()
    }
    const Bx = dx.z.define({
      create: () => ({
        cursors: new Map,
        tO: Gx.d.none
      }),
      update(xx, Hx) {
        let Ox = xx.cursors,
          rx = !1;
        if (Hx.docChanged) {
          const xx = new Map;
          for (const [rx, Kx] of Ox) xx.set(rx, {
            ...Kx,
            anchor: Hx.changes.mapPos(Kx.anchor, 1),
            head: Hx.changes.mapPos(Kx.head, 1)
          });
          Ox = xx, rx = !0
        }
        for (const Kx of Hx.effects)
          if (Kx.is(Ux)) {
            if (!Number.isInteger(Kx.value.anchor) || !Number.isInteger(Kx.value.head)) {
              console.warn(`Code Editor: ignored player ${Kx.value.playerId}'s cursor at ${Kx.value.anchor}-${Kx.value.head}`);
              continue
            }
            const hx = Hx.state.doc.length,
              cx = {
                ...Kx.value,
                anchor: Math.min(Kx.value.anchor, hx),
                head: Math.min(Kx.value.head, hx)
              };
            Ox === xx.cursors && (Ox = new Map(Ox)), Ox.set(cx.playerId, cx), rx = !0
          } else Kx.is(qx) ? Ox.has(Kx.value) && (Ox === xx.cursors && (Ox = new Map(Ox)), Ox.delete(Kx.value), rx = !0) : Kx.is(Lx) && (rx = !0);
        return rx ? {
          cursors: Ox,
          tO: wx(Ox, Date.now())
        } : xx
      },
      provide: xx => Gx.j.tO.from(xx, (xx => xx.tO))
    });
    const Zx = dx.y.define(),
      gx = Gx.d.mark({
        class: "CodeInsertFlash"
      }),
      Cx = dx.z.define({
        create: () => Gx.d.none,
        update(xx, Hx) {
          let Ox = xx.map(Hx.changes);
          for (const rx of Hx.effects) rx.is(Zx) && (Ox = rx.value ? Gx.d.set(gx.range(rx.value.from, rx.value.to)) : Gx.d.none);
          return Ox
        },
        provide: xx => Gx.j.tO.from(xx)
      }),
      kx = dx.z.define({
        create: () => !1,
        update: (xx, Hx) => xx || void 0 !== Hx.annotation(dx.D.userEvent) && !Hx.annotation(dx.D.remote)
      }),
      yx = [Cx, kx];

    function vx(xx) {
      return xx.field(kx)
    }
    const xH = 3e4;

    function HH(xx, Hx) {
      const Ox = (0, cx.useRef)(null);
      (0, cx.useEffect)((() => {
        var xx;
        (null === (xx = Ox.current) || void 0 === xx ? void 0 : xx.path) !== Hx && (Ox.current = null)
      }), [Hx]);
      const rx = xx => {
        var rx;
        const Kx = Ox.current;
        if (null === xx || void 0 === xx || !xx.dom.isConnected || !Kx || Kx.path !== Hx) return;
        Ox.current = null;
        const {
          Wo: cx
        } = Kx;
        if (cx && null !== cx.text && performance.now() - cx.at < xH) {
          const Hx = function(xx, Hx) {
            if (xx === Hx) return null;
            const Ox = Math.min(xx.length, Hx.length);
            let rx = 0;
            for (; rx < Ox && xx[rx] === Hx[rx];) rx++;
            let Kx = 0;
            for (; Kx < Ox - rx && xx[xx.length - 1 - Kx] === Hx[Hx.length - 1 - Kx];) Kx++;
            return {
              from: rx,
              to: xx.length - Kx,
              insert: Hx.slice(rx, Hx.length - Kx)
            }
          }(xx.state.doc.toString(), cx.text);
          null !== Hx && xx.dispatch({
            changes: Hx,
            userEvent: cx.placed ? "input" : void 0
          })
        }
        const {
          doc: Jx
        } = xx.state, tx = Jx.line(Math.min(Math.max(Kx.line, 1), Jx.lines)), Sx = tx.from + Math.min(null !== (rx = Kx.column) && void 0 !== rx ? rx : 0, tx.length);
        xx.dispatch({
          selection: {
            anchor: Sx
          },
          effects: hx.e.scrollIntoView(Sx, {
            y: "center"
          }),
          userEvent: null !== cx && void 0 !== cx && cx.placed ? "select" : void 0
        }), !1 !== (null === cx || void 0 === cx ? void 0 : cx.focused) && xx.focus()
      };
      return (0, Wx.e)("CodeEditorGoToLine", (Hx => {
        Ox.current = Hx, rx(xx.current)
      })), (0, Wx.e)("CodeEditorKeepEdits", (() => {
        const rx = xx.current;
        if (null === rx || !rx.dom.isConnected || null === Hx) return;
        const {
          doc: Kx,
          selection: hx
        } = rx.state, {
          head: cx
        } = hx.main, Jx = Kx.lineAt(cx), tx = {
          text: (0, ux.k)(rx.state).length > 0 ? Kx.toString() : null,
          at: performance.now(),
          focused: rx.hasFocus,
          placed: vx(rx.state)
        };
        Ox.current = {
          path: Hx,
          line: Jx.number,
          column: cx - Jx.from,
          Wo: tx
        }
      })), xx => {
        var Kx;
        const hx = Ox.current;
        !1 === (null === hx || void 0 === hx || null === (Kx = hx.Wo) || void 0 === Kx ? void 0 : Kx.focused) && hx.path === Hx || xx.focus(), rx(xx)
      }
    }
    var OH = Ox(5412),
      rH = Ox(1360);

    function KH(xx, Hx) {
      const {
        t: Ox
      } = (0, rH.D)();
      (0, Wx.e)("CodeEditorInsertText", (rx => {
        let {
          text: Kx,
          focus: hx
        } = rx;
        const cx = xx.current,
          Jx = null !== cx && void 0 !== cx && cx.dom.isConnected ? function(xx, Hx) {
            if (!vx(xx)) return null;
            const {
              from: Ox,
              to: rx
            } = xx.selection.main, Kx = Ox + Hx.length;
            return {
              changes: {
                from: Ox,
                to: rx,
                insert: Hx
              },
              selection: {
                anchor: Kx
              },
              effects: [Gx.j.scrollIntoView(Kx, {
                y: "center"
              }), Zx.of({
                from: Ox,
                to: Kx
              })],
              userEvent: "input"
            }
          }(cx.state, Kx) : null;
        null !== cx && null !== Jx ? (cx.dispatch(Jx), hx && cx.focus(), setTimeout((() => {
          cx.dom.isConnected && cx.dispatch({
            effects: Zx.of(null)
          })
        }), 1500)) : (0, OH.b)(Kx).then((() => {
          Hx({
            message: Ox("codeEditorWorld:pickCopied", {
              coords: Kx
            }),
            type: "success"
          })
        }), (xx => {
          console.error("Pick could not copy the coordinates", xx), Hx({
            message: Ox("codeEditorWorld:pickPlaceCursor", {
              coords: Kx
            }),
            type: "warning"
          })
        }))
      }))
    }
    var hH = Ox(54729);
    const cH = "#e45649",
      JH = "#383a42",
      tH = "#696c77",
      SH = "#986801",
      DH = "#e5e5e6",
      oH = "#fafafa",
      iH = "#eaeaeb",
      XH = "#526fff",
      IH = Gx.j.theme({
        "&": {
          color: JH,
          backgroundColor: oH
        },
        ".cm-content": {
          caretColor: XH
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: XH
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: JH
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
          backgroundColor: oH,
          color: tH,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: DH
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: iH
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: iH,
          borderBottomColor: iH
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: DH,
            color: JH
          }
        }
      }, {
        dark: !1
      }),
      jH = ex.e.define([{
        tag: hH.i.keyword,
        color: "#a626a4"
      }, {
        tag: [hH.i.name, hH.i.deleted, hH.i.character, hH.i.propertyName, hH.i.macroName],
        color: cH
      }, {
        tag: [hH.i.function(hH.i.variableName), hH.i.labelName],
        color: "#4078f2"
      }, {
        tag: [hH.i.color, hH.i.constant(hH.i.name), hH.i.standard(hH.i.name)],
        color: SH
      }, {
        tag: [hH.i.definition(hH.i.name), hH.i.separator],
        color: JH
      }, {
        tag: [hH.i.typeName, hH.i.className, hH.i.number, hH.i.changed, hH.i.annotation, hH.i.modifier, hH.i.self, hH.i.namespace],
        color: "#c18401"
      }, {
        tag: [hH.i.operator, hH.i.operatorKeyword, hH.i.url, hH.i.escape, hH.i.regexp, hH.i.link, hH.i.special(hH.i.string)],
        color: "#0184bc"
      }, {
        tag: [hH.i.meta, hH.i.comment],
        color: tH
      }, {
        tag: hH.i.strong,
        fontWeight: "bold"
      }, {
        tag: hH.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: hH.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: hH.i.link,
        color: tH,
        textDecoration: "underline"
      }, {
        tag: hH.i.heading,
        fontWeight: "bold",
        color: cH
      }, {
        tag: [hH.i.atom, hH.i.bool, hH.i.special(hH.i.variableName)],
        color: SH
      }, {
        tag: [hH.i.processingInstruction, hH.i.string, hH.i.inserted],
        color: "#50a14f"
      }, {
        tag: hH.i.invalid,
        color: "#000000"
      }]),
      NH = [IH, (0, ex.hb)(jH)];
    var AH = Ox(39252),
      fH = Ox(54851);
    const TH = hx.l.define(),
      aH = hx.o.define({
        create: () => !1,
        update(xx, Hx) {
          for (const Ox of Hx.effects) Ox.is(TH) && (xx = Ox.value);
          return xx
        }
      }),
      PH = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function zH(xx, Hx) {
      return [aH, hx.s.fromClass(class {
        constructor(xx) {
          this.view = xx, this.onDown = xx => {
            const Hx = xx.target instanceof Element && null !== xx.target.closest(".cm-tooltip");
            0 !== xx.button || Hx || this.view.state.field(aH) || this.view.dispatch({
              effects: TH.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(aH) && this.view.dispatch({
              effects: TH.of(!1)
            })
          }, xx.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), hx.A.compute(["selection", aH], (Ox => function(xx, Hx, Ox) {
        const rx = xx.selection.main;
        return rx.empty || xx.field(aH) || xx.sliceDoc(rx.from, rx.to).trim().length < 2 ? null : {
          pos: rx.from,
          above: !0,
          create: xx => {
            const rx = document.createElement("div");
            rx.className = "CodeSelectionActions", rx.setAttribute("role", "toolbar"), rx.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: Kx,
                label: hx
              }
              of PH) {
              if (!Ox && "explain" !== Kx) continue;
              const cx = document.createElement("button");
              cx.type = "button", cx.textContent = hx, "change" !== Kx && (cx.title = fH.d, cx.dataset.asksAi = "true"), cx.addEventListener("mousedown", (xx => {
                xx.preventDefault()
              })), cx.addEventListener("click", (() => {
                const Ox = xx.state.selection.main;
                if (Ox.empty) return;
                const rx = {
                  action: Kx,
                  path: Hx,
                  fromLine: xx.state.doc.lineAt(Ox.from).number,
                  toLine: xx.state.doc.lineAt(Ox.to > Ox.from && xx.state.doc.lineAt(Ox.to).from === Ox.to ? Ox.to - 1 : Ox.to).number,
                  text: xx.state.sliceDoc(Ox.from, Ox.to)
                };
                Qx.j.ao("WorldCodeAiSelection", rx), xx.dispatch({
                  selection: {
                    anchor: Ox.to
                  }
                })
              })), rx.appendChild(cx)
            }
            return {
              dom: rx
            }
          }
        }
      }(Ox, xx, Hx)))]
    }
    var WH = Ox(1484);
    const YH = new Set(["(", "{", "[", "<"]),
      FH = new Set([")", "}", "]", ">"]),
      uH = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function dH(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function Ox(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const rx = [];
        for (const Kx of xx) {
          let xx;
          xx = "punctuation" === Kx.kind ? uH.text : "parameterName" === Kx.kind ? uH.parameterName : Hx, rx.push({
            str: Kx.text,
            style: {
              color: xx,
              opacity: Ox ? .5 : void 0
            }
          })
        }
        return rx
      }
      const rx = [];
      if (rx.push(...Ox(xx.prefixDisplayParts, uH.text)), xx.parameters.length > 0) {
        rx.push("\n");
        for (let Kx = 0; Kx < xx.parameters.length; Kx++) {
          const hx = xx.parameters[Kx];
          rx.push("\t"), rx.push(...Ox(hx.displayParts, uH.parameter, null !== Hx && Kx !== Hx)), rx.push("\n")
        }
      }
      return rx.push(...Ox(xx.suffixDisplayParts, uH.suffix)), xx.documentation && (rx.push("\n\n"), rx.push(...Ox(xx.documentation, uH.docs))), rx
    }
    var GH = function(xx) {
      return xx[xx.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", xx[xx.DuplicateIdentifier = 2300] = "DuplicateIdentifier", xx
    }(GH || {});
    const bH = new Set([GH.DuplicateIdentifier]),
      MH = new Set([GH.VariableDefinedElsewhere]),
      QH = new Set([]),
      mH = "/index.js";

    function sH(xx) {
      return "/" + xx
    }

    function nH(xx, Hx, Ox) {
      xx.getSourceFile(Hx) && xx.deleteFile(Hx), xx.createFile(Hx, Ox)
    }

    function lH(xx) {
      return !!xx && ((0, Px.s)(xx) || (0, Px.q)(xx))
    }

    function eH(xx, Hx, Ox) {
      return () => {
        let rx = [...Hx.languageService.getSemanticDiagnostics(Ox), ...Hx.languageService.getSyntacticDiagnostics(Ox)];
        return rx = rx.filter((xx => !(0, Yx.O)(xx.start) && !(0, Yx.O)(xx.length) && !bH.has(xx.code))), xx || (rx = rx.filter((xx => !MH.has(xx.code)))), rx.map((xx => ({
          from: xx.start,
          to: xx.start + xx.length,
          message: "string" === typeof xx.messageText ? xx.messageText : xx.messageText.messageText,
          severity: QH.has(xx.code) ? "warning" : "error"
        })))
      }
    }

    function pH(xx, Hx) {
      return Ox => {
        var rx, Kx;
        const hx = xx.languageService.getCompletionsAtPosition(Hx, Ox.pos, {});
        if (!hx) return {
          from: Ox.pos,
          options: []
        };
        let cx = null !== (rx = null === (Kx = hx.optionalReplacementSpan) || void 0 === Kx ? void 0 : Kx.start) && void 0 !== rx ? rx : Ox.pos;
        if (!hx.optionalReplacementSpan) {
          const xx = Ox.state.doc.sliceString(0, Ox.pos);
          for (; cx > 0 && /[\w$]/.test(xx[cx - 1]);) cx--
        }
        return hx.entries = hx.entries.filter((xx => xx.kind !== jx().ScriptElementKind.warning)), {
          from: cx,
          options: hx.entries.map((rx => {
            var Kx, hx, Jx, tx;
            const Sx = xx.languageService.getCompletionEntryDetails(Hx, Ox.pos, rx.name, {}, rx.source, {}, rx.data),
              Dx = null !== (Kx = null === (hx = rx.replacementSpan) || void 0 === hx ? void 0 : hx.start) && void 0 !== Kx ? Kx : cx,
              ox = rx.replacementSpan ? rx.replacementSpan.start + rx.replacementSpan.length : Ox.pos,
              ix = null !== (Jx = rx.insertText) && void 0 !== Jx ? Jx : rx.name;
            return {
              label: rx.name,
              detail: null === Sx || void 0 === Sx ? void 0 : Sx.displayParts.map((xx => xx.text)).join(""),
              info: null === Sx || void 0 === Sx || null === (tx = Sx.documentation) || void 0 === tx ? void 0 : tx.map((xx => xx.text)).join(""),
              apply: xx => {
                xx.dispatch({
                  changes: {
                    from: Dx,
                    to: ox,
                    insert: ix
                  },
                  selection: {
                    anchor: Dx + ix.length
                  }
                })
              }
            }
          }))
        }
      }
    }

    function EH(xx) {
      return Hx => {
        const Ox = document.createElement("div");
        Ox.className = "CodeEditorTooltip";
        let rx = !1;
        return queueMicrotask((() => {
          rx || (Jx.render((0, WH.jsx)(ix.e, {
            text: xx
          }), Ox), Hx.requestMeasure())
        })), {
          dom: Ox,
          destroy() {
            rx = !0, queueMicrotask((() => {
              Jx.unmountComponentAtNode(Ox)
            }))
          }
        }
      }
    }

    function RH(xx, Hx, Ox) {
      return rx => {
        var Kx;
        if (!Hx) return [];
        const hx = null === (Kx = rx.selection.bN[0]) || void 0 === Kx ? void 0 : Kx.head;
        if (void 0 === hx) return [];
        const cx = xx.languageService.getSignatureHelpItems(Ox, hx, {});
        if (!cx || !cx.items.length) return [];
        const Jx = cx.applicableSpan.start - cx.items[0].prefixDisplayParts.map((xx => xx.text)).join("").length,
          tx = cx.applicableSpan.start,
          Sx = rx.doc.lineAt(hx),
          Dx = Sx.from,
          ox = Math.min(Sx.to, hx);
        let ix, Xx;
        return Jx < Dx ? (ix = Dx, Xx = ox) : (ix = Jx, Xx = tx), [{
          pos: ix,
          end: Xx,
          above: !1,
          create: EH(dH(cx.items[0], cx.argumentIndex))
        }]
      }
    }

    function UH(xx, Hx) {
      return (Ox, rx, Kx) => {
        const hx = xx.languageService.getQuickInfoAtPosition(Hx, rx);
        if (!hx) return [];
        const cx = hx.textSpan.start,
          Jx = hx.textSpan.start + hx.textSpan.length;
        if (rx < cx || rx >= Jx) return [];
        if (hx.kind === jx().ScriptElementKind.memberFunctionElement || hx.kind === jx().ScriptElementKind.variableElement && "declare" === hx.kindModifiers) {
          const xx = hx.displayParts.findIndex((xx => "space" === xx.kind)); - 1 !== xx && (hx.displayParts = hx.displayParts.slice(xx));
          const Hx = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            Ox = hx.displayParts.findIndex((xx => "punctuation" === xx.kind && "(" === xx.text)); - 1 !== Ox && (Hx.prefixDisplayParts = hx.displayParts.slice(0, Ox + 1), hx.displayParts = hx.displayParts.slice(Ox + 1));
          const rx = hx.displayParts.findLastIndex((xx => "punctuation" === xx.kind && ")" === xx.text)); - 1 !== rx && (Hx.suffixDisplayParts = hx.displayParts.slice(rx), hx.displayParts = hx.displayParts.slice(0, rx));
          let Kx = 0,
            tx = [];
          for (const cx of hx.displayParts)
            if (YH.has(cx.text) ? Kx++ : FH.has(cx.text) && Kx--, "lineBreak" !== cx.kind) {
              if ("space" === cx.kind) {
                if (0 === tx.length) continue;
                tx.push({
                  kind: "space",
                  text: " "
                })
              } else tx.push(cx);
              0 === Kx && "," === cx.text && (Hx.parameters.push({
                displayParts: tx
              }), tx = [])
            } return tx.length > 0 && Hx.parameters.push({
            displayParts: tx
          }), Hx.documentation = hx.documentation, [{
            pos: cx,
            end: Jx,
            above: !0,
            create: EH(dH(Hx))
          }]
        }
        const tx = [];
        for (const xx of hx.displayParts) tx.push({
          str: xx.text,
          style: {
            color: uH.text
          }
        });
        if (hx.documentation) {
          tx.push("\n\n");
          for (const xx of hx.documentation) tx.push({
            str: xx.text,
            style: {
              color: uH.docs
            }
          })
        }
        return [{
          pos: cx,
          end: Jx,
          above: !0,
          create: EH(tx)
        }]
      }
    }
    const qH = {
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
      semicolons: jx().SemicolonPreference.Insert
    };
    const LH = hx.l.define(),
      VH = {
        lineNumbers: !0,
        tabSize: 4
      };

    function wH(xx) {
      let {
        isLobbyCode: Hx,
        code: Ox,
        onChange: Jx,
        canEditCode: ix,
        setTemporaryMessage: Ix,
        close: Yx,
        showTooltips: Vx,
        lightMode: wx,
        collabState: Zx,
        onRemoteDocChange: gx,
        files: Cx,
        activePath: kx,
        pluginName: vx,
        pluginFile: xH,
        pluginSource: OH,
        setActiveDocReplacer: rH,
        showAiHints: hH,
        canAiChangeCode: cH = ix
      } = xx;
      const [JH, tH] = (0, cx.useState)(null), SH = null === Zx || void 0 === Zx ? void 0 : Zx.version, DH = null === Zx || void 0 === Zx ? void 0 : Zx.clientID, oH = (0, cx.useRef)({
        isLobbyCode: Hx,
        files: Cx,
        code: Ox,
        activePath: kx
      }), iH = (0, cx.useRef)(gx);
      iH.current = gx;
      const XH = (0, cx.useRef)(null),
        IH = (0, cx.useRef)(Zx);
      IH.current = Zx;
      const jH = (0, cx.useRef)(null),
        fH = (0, cx.useRef)(null),
        TH = (0, cx.useRef)(null),
        aH = (0, cx.useRef)(Yx);
      aH.current = Yx;
      const PH = (0, cx.useRef)(Ox);
      PH.current = Ox;
      const YH = (0, cx.useRef)(OH);
      YH.current = OH;
      const FH = function(xx, Hx, Ox, rx) {
        return Ox ? `/plugin-preview/${Ox}/${null!==rx&&void 0!==rx?rx:"index.ts"}` : xx ? sH(null !== Hx && void 0 !== Hx ? Hx : ax.f) : mH
      }(Hx, kx, vx, xH);
      (0, cx.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: xx,
            files: Hx,
            code: Ox,
            activePath: rx
          } = oH.current, Kx = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: jx().ModuleKind.ESNext,
            moduleResolution: jx().ModuleResolutionKind.Bundler,
            target: jx().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(Tx.f).map((xx => [xx.specifier, [xx.typesVfsPath]])))
            }
          }, hx = new Map, cx = [];
          if (xx) {
            const xx = null !== Hx && void 0 !== Hx ? Hx : {
              [ax.f]: Ox || "\n"
            };
            for (const [Hx, Ox] of Object.entries(xx)) {
              const xx = sH(Hx);
              hx.set(xx, Ox || "\n"), cx.push(xx)
            }
            const Kx = sH(null !== rx && void 0 !== rx ? rx : ax.f);
            hx.has(Kx) ? hx.set(Kx, Ox || "\n") : (hx.set(Kx, Ox || "\n"), cx.push(Kx)), hx.set("/node_modules/@bloxd/index.d.ts", Dx.default), cx.push("/node_modules/@bloxd/index.d.ts");
            for (const Hx of Object.values(Tx.f)) {
              hx.set(Hx.typesVfsPath, Hx.types), cx.push(Hx.typesVfsPath);
              for (const [xx, Ox] of Object.entries(Hx.files)) {
                const rx = `/plugin-preview/${Hx.name}/${xx}`;
                hx.set(rx, Ox || "\n"), cx.push(rx)
              }
            }
          } else hx.set(mH, Ox || "\n"), cx.push(mH);
          hx.set("/globals.d.ts", xx ? Sx.c : tx.b), hx.set("/lib.d.ts", ox.c), cx.push("/globals.d.ts", "/lib.d.ts");
          const Jx = Xx.b(hx),
            ix = Xx.d(Jx, cx, jx(), Kx);
          tH({
            wo: ix,
            fsMap: hx
          })
        }()
      }), []), (0, cx.useEffect)((() => {
        var xx, rx;
        if (!JH || !Hx) return;
        const {
          wo: Kx,
          fsMap: hx
        } = JH;
        if (function(xx, Hx, Ox) {
            const rx = new Set;
            for (const [Kx, hx] of Object.entries(Ox)) {
              const Ox = sH(Kx);
              rx.add(Ox);
              const cx = hx || "\n";
              Hx.get(Ox) !== cx && (Hx.set(Ox, cx), nH(xx, Ox, cx))
            }
            for (const Kx of [...Hx.keys()]) "/globals.d.ts" === Kx || "/lib.d.ts" === Kx || Kx.startsWith("/node_modules/") || Kx.startsWith("/plugin-preview/") || rx.has(Kx) || (Hx.delete(Kx), xx.getSourceFile(Kx) && xx.deleteFile(Kx))
          }(Kx, hx, null !== Cx && void 0 !== Cx ? Cx : {
            [ax.f]: Ox || "\n"
          }), vx) return void nH(Kx, FH, OH || "\n");
        const cx = null !== (xx = null === (rx = XH.current) || void 0 === rx ? void 0 : rx.state.doc.toString()) && void 0 !== xx ? xx : Ox;
        nH(Kx, FH, cx || "\n")
      }), [Cx, kx, JH, vx, OH, FH, Ox, Hx]), (0, cx.useEffect)((() => {
        if (!JH) return;
        const {
          wo: xx
        } = JH;
        nH(xx, FH, (vx ? OH : Ox) || "\n")
      }), [Ox, vx, OH, FH, JH]), (0, cx.useEffect)((() => () => {
        fH.current && (fH.current(), fH.current = null)
      }), []), (0, cx.useEffect)((() => (rH(((xx, Hx) => {
        if (vx) return !1;
        const Ox = XH.current,
          rx = IH.current,
          Kx = rx ? (0, Px.D)(rx.docKey) : null;
        if (!Ox || !rx || jH.current !== rx.clientID || xx !== Kx) return !1;
        const hx = Ox.state.doc.toString();
        return hx !== Hx && Ox.dispatch({
          changes: {
            from: 0,
            to: hx.length,
            insert: Hx
          }
        }), !0
      })), () => {
        XH.current = null, jH.current = null, rH(null)
      })), [rH, vx]);
      const uH = Hx ? vx ? null : null !== kx && void 0 !== kx ? kx : ax.f : AH.d,
        dH = HH(XH, uH);
      KH(XH, Ix), (0, Wx.e)("FormatCode", (() => {
        if (!JH || !XH.current || vx) return;
        const {
          wo: xx,
          fsMap: Ox
        } = JH, rx = xx.getSourceFile(FH).getFullText();
        let Kx = 0;
        if (Hx && Cx)
          for (const [Hx, Jx] of Object.entries(Cx)) Hx !== (null !== kx && void 0 !== kx ? kx : ax.f) && (Kx += Jx.length);
        const hx = function(xx, Hx, Ox, rx, Kx) {
          const hx = xx.languageService.getFormattingEditsForDocument(rx, qH);
          if (!hx.length) return Fx.e.error("Code is already formatted.");
          hx.sort(((xx, Hx) => Hx.span.start - xx.span.start));
          let cx = xx.getSourceFile(rx).getFullText();
          for (const Jx of hx) cx = cx.slice(0, Jx.span.start) + Jx.NJ + cx.slice(Jx.span.start + Jx.span.length);
          return cx !== (Ox ? (0, zx.j)(cx, Kx) : (0, zx.i)(cx)) ? Fx.e.error("Formatting the code will go beyond the character limit.") : Fx.e.value(cx)
        }(xx, 0, Hx, FH, Kx);
        if (hx.isError()) return void Ix({
          message: hx.asError().message,
          type: "warning"
        });
        const cx = hx.getValue();
        cx && (XH.current.dispatch({
          changes: {
            from: 0,
            to: rx.length,
            insert: cx
          },
          selection: {
            anchor: cx.length
          }
        }), nH(xx, FH, cx), Jx(cx))
      }));
      const GH = (0, cx.useMemo)((() => {
        if (!JH) return [];
        const {
          wo: xx,
          fsMap: Ox
        } = JH;
        ! function(xx, Hx, Ox, rx) {
          if (xx.getSourceFile(Ox)) return;
          const Kx = rx || "\n";
          Hx.set(Ox, Kx), xx.createFile(Ox, Kx)
        }(xx, Ox, FH, (vx ? YH.current : PH.current) || "\n");
        const cx = Hx && lH(vx ? null !== xH && void 0 !== xH ? xH : "index.ts" : kx),
          Jx = [(0, Kx.e)({
            jsx: !1,
            typescript: cx
          }), hx.i.highest(hx.e.domEventHandlers({
            keydown: xx => "Escape" === xx.key ? (aH.current(), xx.stopPropagation(), !0) : (xx.stopPropagation(), !1)
          })), (0, rx.d)({
            override: [pH(xx, FH)]
          }), Gx.q.fromClass(class {
            constructor(xx) {
              this.view = xx, this.timeout = null, this.scheduleParse()
            }
            update(xx) {
              (xx.docChanged || xx.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const xx = this.view.viewport.to;
                (0, ex.kb)(this.view.state, xx) || (0, ex.Q)(this.view, xx, px) || this.scheduleParse()
              }), Ex))
            }
          }), ...yx, hx.e.lineWrapping, hx.o.define({
            create: RH(xx, Vx, FH),
            update(Hx, Ox) {
              const rx = Ox.effects.some((xx => xx.is(LH)));
              return Ox.docChanged || Ox.selection || rx ? (nH(xx, FH, Ox.state.doc.toString() || " "), RH(xx, Vx, FH)(Ox.state)) : Hx
            },
            provide: xx => hx.A.computeN([xx], (Hx => Hx.field(xx)))
          }), (0, hx.x)(UH(xx, FH)), (0, Ax.g)(eH(Hx, xx, FH)), hx.s.fromClass(class {
            constructor(xx) {
              this.view = xx, this.searchPanel = null
            }
            update(xx) {
              const Hx = xx.view.dom.querySelector(".cm-search");
              if (Hx !== this.searchPanel) {
                if (this.searchPanel = Hx, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (xx => {
                  "Escape" === xx.key && (0, Nx.b)(this.view), xx.stopPropagation()
                }))
              }
            }
          })];
        hH && !vx && Jx.push(zH(Hx ? null !== kx && void 0 !== kx ? kx : ax.f : AH.d, cH));
        const tx = IH.current;
        if (tx && !vx) {
          Jx.push(... function(xx, Hx, Ox, rx, Kx) {
            let hx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const cx = (0, Px.D)(Ox),
              Jx = Gx.q.fromClass(class {
                constructor(xx) {
                  this.view = xx, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = Qx.j.subscribe("codeCollab", (xx => {
                    xx.docKey === cx && xx.type === Px.f.Updates && (xx.updates ? this.applyUpdates(xx.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(xx) {
                  const Hx = JSON.parse(xx).map((xx => ({
                    clientID: xx.clientID,
                    changes: dx.ChangeSet.fromJSON(xx.changes)
                  })));
                  Hx.length > 0 && (this.view.dispatch((0, ux.i)(this.view.state, Hx)), Kx && Kx(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(xx) {
                  hx && (xx.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const xx = (0, ux.k)(this.view.state);
                  if (this.pushing || !xx.length) return;
                  const Hx = Date.now() - this.lastPushTime;
                  if (Hx < lx) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), lx - Hx)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), sx);
                  const Ox = (0, ux.e)(this.view.state),
                    Kx = xx.map((xx => ({
                      clientID: xx.clientID,
                      changes: xx.changes.toJSON()
                    }))),
                    hx = JSON.stringify(Kx);
                  hx.length <= Px.i ? bx.gameBridge.send("sendCodeCollab", {
                    KH: Px.c.Push,
                    hH: cx,
                    cH: Ox,
                    SH: hx
                  }) : (0, mx.postJsonWithMetricsCookiesAndJsonResponse)(`${rx.gsUrl}/code/collab-push`, Mx.p["collab-push"].toBuffer({
                    gameNameWithVariation: rx.gameNameWithVariation,
                    lobbyName: rx.lobbyName,
                    docKey: cx,
                    version: Ox,
                    updates: hx
                  }), {
                    retries: 0
                  }).catch((xx => {
                    console.error("[CodeCollab] HTTP push failed", xx)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const xx = (0, ux.e)(this.view.state);
                  (0, mx.postJsonWithMetricsCookiesAndJsonResponse)(`${rx.gsUrl}/code/collab-pull`, Mx.p["collab-pull"].toBuffer({
                    gameNameWithVariation: rx.gameNameWithVariation,
                    lobbyName: rx.lobbyName,
                    docKey: cx,
                    fromVersion: xx
                  }), {
                    retries: 1
                  }).then((xx => {
                    this.destroyed || (xx.fullDoc ? Qx.j.ao("codeCollabRejoin", {
                      docKey: cx,
                      doc: xx.fullDoc,
                      version: xx.version
                    }) : this.applyUpdates(xx.updates))
                  })).catch((xx => {
                    console.error("[CodeCollab] Pull failed", xx)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const xx = Date.now();
                  if (xx - this.lastCursorSent < nx) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), nx)));
                  this.lastCursorSent = xx;
                  const Hx = this.view.state.selection.main;
                  bx.gameBridge.send("sendCodeCollab", {
                    KH: Px.c.Cursor,
                    hH: cx,
                    XH: Hx.anchor,
                    IH: Hx.head
                  })
                }
                destroy() {
                  this.destroyed = !0, Qx.j.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, ux.c)({
              startVersion: xx,
              clientID: Hx
            }), Jx]
          }(SH, DH, tx.docKey, tx.httpConfig, (xx => {
            var Hx;
            null === (Hx = iH.current) || void 0 === Hx || Hx.call(iH, xx)
          }), ix));
          const xx = function(xx, Hx) {
            const Ox = (0, Px.D)(xx);
            return {
              extensions: [Bx],
              connect(xx) {
                if (Hx) {
                  const Ox = Hx.map((xx => Ux.of({
                    playerId: xx.playerId,
                    playerName: xx.playerName,
                    colour: xx.colour,
                    anchor: xx.anchor,
                    head: xx.head,
                    lastMoved: Date.now()
                  })));
                  Ox.length > 0 && xx.dispatch({
                    effects: Ox
                  })
                }
                const rx = Qx.j.subscribe("codeCollab", (Hx => {
                    if (Hx.docKey === Ox)
                      if (Hx.type === Px.f.RemoteCursor) xx.dispatch({
                        effects: Ux.of({
                          playerId: Hx.playerId,
                          playerName: Hx.playerName,
                          colour: Hx.colour,
                          anchor: Hx.anchor,
                          head: Hx.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (Hx.type === Px.f.Presence) {
                      const Ox = JSON.parse(Hx.peers),
                        rx = new Set(Ox.map((xx => xx.playerId))),
                        Kx = xx.state.field(Bx),
                        hx = [];
                      for (const [xx] of Kx.cursors) rx.has(xx) || hx.push(qx.of(xx));
                      hx.length > 0 && xx.dispatch({
                        effects: hx
                      })
                    }
                  })),
                  Kx = setInterval((() => {
                    xx.dom.isConnected ? xx.dispatch({
                      effects: Lx.of(Date.now())
                    }) : clearInterval(Kx)
                  }), Rx);
                return () => {
                  Qx.j.unsubscribe(rx), clearInterval(Kx)
                }
              }
            }
          }(tx.docKey, tx.existingCursors);
          Jx.push(...xx.extensions), TH.current = xx.connect
        } else TH.current = null;
        return Jx
      }), [Hx, JH, Vx, SH, DH, FH, kx, vx, xH, ix, hH, cH]);
      if (!JH || !Zx && !vx) return (0, WH.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, WH.jsx)(fx.c, {})
      });
      const bH = vx ? `plugin-${vx}-${null!==xH&&void 0!==xH?xH:"index.ts"}` : Zx ? `collab-${Zx.clientID}` : `local-${Hx}`;
      return (0, WH.jsx)(hx.w, {
        value: vx ? null !== OH && void 0 !== OH ? OH : "" : Ox,
        onChange: Jx,
        extensions: GH,
        className: "CodeEditorContent",
        theme: wx ? NH : "dark",
        editable: ix && !vx,
        basicSetup: VH,
        onCreateEditor: xx => {
          var Hx;
          XH.current = xx, jH.current = null !== (Hx = null === Zx || void 0 === Zx ? void 0 : Zx.clientID) && void 0 !== Hx ? Hx : null, dH(xx), fH.current && fH.current(), TH.current && (fH.current = TH.current(xx))
        }
      }, bH)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);