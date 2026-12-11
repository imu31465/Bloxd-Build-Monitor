export const id = 326;
export const ids = [326];
export const modules = {
  53411: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => iE
    });
    var Kx = Hx(53415),
      rx = Hx(53462),
      vx = Hx(53464),
      Bx = Hx(76),
      ox = Hx(89),
      fx = Hx(53482),
      cx = Hx(53485),
      Tx = Hx(7126),
      px = Hx(53494),
      hx = Hx(2395),
      Px = Hx(53501),
      Zx = Hx(53517),
      jx = Hx.n(Zx),
      Yx = Hx(53470),
      Sx = Hx(53476),
      dx = Hx(1781),
      Gx = Hx(40844),
      ux = Hx(759),
      ax = Hx(4021),
      Rx = Hx(39890),
      tx = Hx(1766),
      Ax = Hx(735),
      bx = Hx(1432),
      Qx = Hx(53573),
      nx = Hx(53421),
      wx = Hx(53423),
      Dx = Hx(2437),
      Fx = Hx(3216),
      Xx = Hx(30),
      qx = Hx(1331);
    const gx = 1e4,
      Vx = 250,
      Ix = 250;
    var lx = Hx(53441);
    const yx = 50,
      Ux = 100;
    const kx = 2e3,
      Mx = nx.L.define(),
      Jx = nx.L.define(),
      ex = nx.L.define();
    class mx extends wx.n {
      constructor(xx, Ex, Hx) {
        super(), this.colour = xx, this.playerName = Ex, this.showName = Hx
      }
      toDOM() {
        const xx = document.createElement("span");
        xx.className = "cm-remote-cursor-wrapper", xx.style.borderLeftColor = this.colour;
        const Ex = document.createElement("span");
        if (Ex.className = "cm-remote-cursor", Ex.style.borderLeftColor = this.colour, xx.appendChild(Ex), this.showName) {
          const Ex = document.createElement("span");
          Ex.className = "cm-remote-cursor-name", Ex.style.backgroundColor = this.colour, Ex.textContent = this.playerName, xx.appendChild(Ex)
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

    function Lx(xx, Ex) {
      const Hx = [],
        Kx = [];
      for (const [, Bx] of xx) {
        const xx = Ex - Bx.lastMoved < kx;
        if (Hx.push({
            pos: Bx.head,
            decoration: wx.c.widget({
              widget: new mx(Bx.colour, Bx.playerName, xx),
              side: 1
            })
          }), Bx.anchor !== Bx.head) {
          const xx = Math.min(Bx.anchor, Bx.head),
            Ex = Math.max(Bx.anchor, Bx.head);
          Kx.push({
            from: xx,
            to: Ex,
            decoration: wx.c.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${Bx.colour}33`
              }
            })
          })
        }
      }
      const rx = new nx.A,
        vx = [];
      for (const Bx of Hx) vx.push({
        bias: 1,
        deco: Bx.decoration,
        from: Bx.pos,
        to: Bx.pos
      });
      for (const Bx of Kx) vx.push({
        bias: 0,
        deco: Bx.decoration,
        from: Bx.from,
        to: Bx.to
      });
      vx.sort(((xx, Ex) => xx.from - Ex.from || xx.deco.startSide - Ex.deco.startSide || xx.bias - Ex.bias));
      for (const Bx of vx) rx.add(Bx.from, Bx.to, Bx.deco);
      return rx.finish()
    }
    const Ox = nx.P.define({
      create: () => ({
        cursors: new Map,
        mK: wx.c.none
      }),
      update(xx, Ex) {
        let Hx = xx.cursors,
          Kx = !1;
        if (Ex.docChanged) {
          const xx = new Map;
          for (const [Kx, rx] of Hx) xx.set(Kx, {
            ...rx,
            anchor: Ex.changes.mapPos(rx.anchor, 1),
            head: Ex.changes.mapPos(rx.head, 1)
          });
          Hx = xx, Kx = !0
        }
        for (const rx of Ex.effects)
          if (rx.is(Mx)) {
            if (!Number.isInteger(rx.value.anchor) || !Number.isInteger(rx.value.head)) {
              console.warn(`Code Editor: ignored player ${rx.value.playerId}'s cursor at ${rx.value.anchor}-${rx.value.head}`);
              continue
            }
            const vx = Ex.state.doc.length,
              Bx = {
                ...rx.value,
                anchor: Math.min(rx.value.anchor, vx),
                head: Math.min(rx.value.head, vx)
              };
            Hx === xx.cursors && (Hx = new Map(Hx)), Hx.set(Bx.playerId, Bx), Kx = !0
          } else rx.is(Jx) ? Hx.has(rx.value) && (Hx === xx.cursors && (Hx = new Map(Hx)), Hx.delete(rx.value), Kx = !0) : rx.is(ex) && (Kx = !0);
        return Kx ? {
          cursors: Hx,
          mK: Lx(Hx, Date.now())
        } : xx
      },
      provide: xx => wx.h.mK.from(xx, (xx => xx.mK))
    });
    const Wx = nx.L.define(),
      ix = wx.c.mark({
        class: "CodeInsertFlash"
      }),
      zx = nx.P.define({
        create: () => wx.c.none,
        update(xx, Ex) {
          let Hx = xx.map(Ex.changes);
          for (const Kx of Ex.effects) Kx.is(Wx) && (Hx = Kx.value ? wx.c.set(ix.range(Kx.value.from, Kx.value.to)) : wx.c.none);
          return Hx
        },
        provide: xx => wx.h.mK.from(xx)
      }),
      Nx = nx.P.define({
        create: () => !1,
        update: (xx, Ex) => xx || void 0 !== Ex.annotation(nx.V.userEvent) && !Ex.annotation(nx.V.remote)
      }),
      Cx = [zx, Nx];

    function sx(xx) {
      return xx.field(Nx)
    }
    const xE = 3e4;

    function EE(xx, Ex) {
      const Hx = (0, Bx.useRef)(null);
      (0, Bx.useEffect)((() => {
        var xx;
        (null === (xx = Hx.current) || void 0 === xx ? void 0 : xx.path) !== Ex && (Hx.current = null)
      }), [Ex]);
      const Kx = xx => {
        var Kx;
        const rx = Hx.current;
        if (null === xx || void 0 === xx || !xx.dom.isConnected || !rx || rx.path !== Ex) return;
        Hx.current = null;
        const {
          Ap: Bx
        } = rx;
        if (Bx && null !== Bx.text && performance.now() - Bx.at < xE) {
          const Ex = function(xx, Ex) {
            if (xx === Ex) return null;
            const Hx = Math.min(xx.length, Ex.length);
            let Kx = 0;
            for (; Kx < Hx && xx[Kx] === Ex[Kx];) Kx++;
            let rx = 0;
            for (; rx < Hx - Kx && xx[xx.length - 1 - rx] === Ex[Ex.length - 1 - rx];) rx++;
            return {
              from: Kx,
              to: xx.length - rx,
              insert: Ex.slice(Kx, Ex.length - rx)
            }
          }(xx.state.doc.toString(), Bx.text);
          null !== Ex && xx.dispatch({
            changes: Ex,
            userEvent: Bx.placed ? "input" : void 0
          })
        }
        const {
          doc: ox
        } = xx.state, fx = ox.line(Math.min(Math.max(rx.line, 1), ox.lines)), cx = fx.from + Math.min(null !== (Kx = rx.column) && void 0 !== Kx ? Kx : 0, fx.length);
        xx.dispatch({
          selection: {
            anchor: cx
          },
          effects: vx.e.scrollIntoView(cx, {
            y: "center"
          }),
          userEvent: null !== Bx && void 0 !== Bx && Bx.placed ? "select" : void 0
        }), !1 !== (null === Bx || void 0 === Bx ? void 0 : Bx.focused) && xx.focus()
      };
      return (0, tx.g)("CodeEditorGoToLine", (Ex => {
        Hx.current = Ex, Kx(xx.current)
      })), (0, tx.g)("CodeEditorKeepEdits", (() => {
        const Kx = xx.current;
        if (null === Kx || !Kx.dom.isConnected || null === Ex) return;
        const {
          doc: rx,
          selection: vx
        } = Kx.state, {
          head: Bx
        } = vx.main, ox = rx.lineAt(Bx), fx = {
          text: (0, Qx.j)(Kx.state).length > 0 ? rx.toString() : null,
          at: performance.now(),
          focused: Kx.hasFocus,
          placed: sx(Kx.state)
        };
        Hx.current = {
          path: Ex,
          line: ox.number,
          column: Bx - ox.from,
          Ap: fx
        }
      })), xx => {
        var rx;
        const vx = Hx.current;
        !1 === (null === vx || void 0 === vx || null === (rx = vx.Ap) || void 0 === rx ? void 0 : rx.focused) && vx.path === Ex || xx.focus(), Kx(xx)
      }
    }
    var HE = Hx(4953),
      KE = Hx(1391);

    function rE(xx, Ex) {
      const {
        t: Hx
      } = (0, KE.J)();
      (0, tx.g)("CodeEditorInsertText", (Kx => {
        let {
          text: rx,
          focus: vx
        } = Kx;
        const Bx = xx.current,
          ox = null !== Bx && void 0 !== Bx && Bx.dom.isConnected ? function(xx, Ex) {
            if (!sx(xx)) return null;
            const {
              from: Hx,
              to: Kx
            } = xx.selection.main, rx = Hx + Ex.length;
            return {
              changes: {
                from: Hx,
                to: Kx,
                insert: Ex
              },
              selection: {
                anchor: rx
              },
              effects: [wx.h.scrollIntoView(rx, {
                y: "center"
              }), Wx.of({
                from: Hx,
                to: rx
              })],
              userEvent: "input"
            }
          }(Bx.state, rx) : null;
        null !== Bx && null !== ox ? (Bx.dispatch(ox), vx && Bx.focus(), setTimeout((() => {
          Bx.dom.isConnected && Bx.dispatch({
            effects: Wx.of(null)
          })
        }), 1500)) : (0, HE.j)(rx).then((() => {
          Ex({
            message: Hx("codeEditorWorld:pickCopied", {
              coords: rx
            }),
            type: "success"
          })
        }), (xx => {
          console.error("Pick could not copy the coordinates", xx), Ex({
            message: Hx("codeEditorWorld:pickPlaceCursor", {
              coords: rx
            }),
            type: "warning"
          })
        }))
      }))
    }
    var vE = Hx(53455);
    const BE = "#e45649",
      oE = "#383a42",
      fE = "#696c77",
      cE = "#986801",
      TE = "#e5e5e6",
      pE = "#fafafa",
      hE = "#eaeaeb",
      PE = "#526fff",
      ZE = wx.h.theme({
        "&": {
          color: oE,
          backgroundColor: pE
        },
        ".cm-content": {
          caretColor: PE
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: PE
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: oE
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
          backgroundColor: pE,
          color: fE,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: TE
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: hE
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: hE,
          borderBottomColor: hE
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: TE,
            color: oE
          }
        }
      }, {
        dark: !1
      }),
      jE = lx.c.define([{
        tag: vE.k.keyword,
        color: "#a626a4"
      }, {
        tag: [vE.k.name, vE.k.deleted, vE.k.character, vE.k.propertyName, vE.k.macroName],
        color: BE
      }, {
        tag: [vE.k.function(vE.k.variableName), vE.k.labelName],
        color: "#4078f2"
      }, {
        tag: [vE.k.color, vE.k.constant(vE.k.name), vE.k.standard(vE.k.name)],
        color: cE
      }, {
        tag: [vE.k.definition(vE.k.name), vE.k.separator],
        color: oE
      }, {
        tag: [vE.k.typeName, vE.k.className, vE.k.number, vE.k.changed, vE.k.annotation, vE.k.modifier, vE.k.self, vE.k.namespace],
        color: "#c18401"
      }, {
        tag: [vE.k.operator, vE.k.operatorKeyword, vE.k.url, vE.k.escape, vE.k.regexp, vE.k.link, vE.k.special(vE.k.string)],
        color: "#0184bc"
      }, {
        tag: [vE.k.meta, vE.k.comment],
        color: fE
      }, {
        tag: vE.k.strong,
        fontWeight: "bold"
      }, {
        tag: vE.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: vE.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: vE.k.link,
        color: fE,
        textDecoration: "underline"
      }, {
        tag: vE.k.heading,
        fontWeight: "bold",
        color: BE
      }, {
        tag: [vE.k.atom, vE.k.bool, vE.k.special(vE.k.variableName)],
        color: cE
      }, {
        tag: [vE.k.processingInstruction, vE.k.string, vE.k.inserted],
        color: "#50a14f"
      }, {
        tag: vE.k.invalid,
        color: "#000000"
      }]),
      YE = [ZE, (0, lx.kb)(jE)];
    var SE = Hx(40917),
      dE = Hx(53575);
    const GE = vx.i.define(),
      uE = vx.j.define({
        create: () => !1,
        update(xx, Ex) {
          for (const Hx of Ex.effects) Hx.is(GE) && (xx = Hx.value);
          return xx
        }
      }),
      aE = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function RE(xx, Ex) {
      return [uE, vx.l.fromClass(class {
        constructor(xx) {
          this.view = xx, this.onDown = xx => {
            const Ex = xx.target instanceof Element && null !== xx.target.closest(".cm-tooltip");
            0 !== xx.button || Ex || this.view.state.field(uE) || this.view.dispatch({
              effects: GE.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(uE) && this.view.dispatch({
              effects: GE.of(!1)
            })
          }, xx.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), vx.v.compute(["selection", uE], (Hx => function(xx, Ex, Hx) {
        const Kx = xx.selection.main;
        return Kx.empty || xx.field(uE) || xx.sliceDoc(Kx.from, Kx.to).trim().length < 2 ? null : {
          pos: Kx.from,
          above: !0,
          create: xx => {
            const Kx = document.createElement("div");
            Kx.className = "CodeSelectionActions", Kx.setAttribute("role", "toolbar"), Kx.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: rx,
                label: vx
              }
              of aE) {
              if (!Hx && "explain" !== rx) continue;
              const Bx = document.createElement("button");
              Bx.type = "button", Bx.textContent = vx, "change" !== rx && (Bx.title = dE.b, Bx.dataset.asksAi = "true"), Bx.addEventListener("mousedown", (xx => {
                xx.preventDefault()
              })), Bx.addEventListener("click", (() => {
                const Hx = xx.state.selection.main;
                if (Hx.empty) return;
                const Kx = {
                  action: rx,
                  path: Ex,
                  fromLine: xx.state.doc.lineAt(Hx.from).number,
                  toLine: xx.state.doc.lineAt(Hx.to > Hx.from && xx.state.doc.lineAt(Hx.to).from === Hx.to ? Hx.to - 1 : Hx.to).number,
                  text: xx.state.sliceDoc(Hx.from, Hx.to)
                };
                Xx.l.ap("WorldCodeAiSelection", Kx), xx.dispatch({
                  selection: {
                    anchor: Hx.to
                  }
                })
              })), Kx.appendChild(Bx)
            }
            return {
              dom: Kx
            }
          }
        }
      }(Hx, xx, Ex)))]
    }

    function tE(xx, Ex, Hx) {
      const Kx = Hx || "\n",
        rx = xx.getSourceFile(Ex);
      (null === rx || void 0 === rx ? void 0 : rx.text) !== Kx && (rx && xx.deleteFile(Ex), xx.createFile(Ex, Kx))
    }
    const AE = new WeakMap;

    function bE(xx, Ex) {
      let Hx;
      const Kx = new Map;
      return rx => {
        var vx, Bx, ox;
        null === (vx = Hx) || void 0 === vx || vx.disconnect(), Hx = new nE;
        const fx = Hx.whenVisible,
          cx = xx.languageService.getCompletionsAtPosition(Ex, rx.pos, {}),
          Tx = xx.getSourceFile(Ex);
        if (!cx) return {
          from: rx.pos,
          options: []
        };
        let px = null !== (Bx = null === (ox = cx.optionalReplacementSpan) || void 0 === ox ? void 0 : ox.start) && void 0 !== Bx ? Bx : rx.pos;
        if (!cx.optionalReplacementSpan) {
          const xx = rx.state.doc.sliceString(0, rx.pos);
          for (; px > 0 && /[\w$]/.test(xx[px - 1]);) px--
        }
        const hx = cx.entries.filter((xx => xx.kind !== jx().ScriptElementKind.warning));
        return {
          from: px,
          options: hx.map((Hx => {
            var vx, Bx, ox, cx;
            const hx = null !== (vx = null === (Bx = Hx.replacementSpan) || void 0 === Bx ? void 0 : Bx.start) && void 0 !== vx ? vx : px,
              Px = Hx.replacementSpan ? Hx.replacementSpan.start + Hx.replacementSpan.length : rx.pos,
              Zx = null !== (ox = Hx.insertText) && void 0 !== ox ? ox : Hx.name;
            let Yx;
            const Sx = () => (Yx || xx.getSourceFile(Ex) !== Tx || (Yx = xx.languageService.getCompletionEntryDetails(Ex, rx.pos, Hx.name, {}, Hx.source, {}, Hx.data)), Yx),
              dx = {
                label: Hx.name,
                info: () => {
                  var xx;
                  const Ex = jx().displayPartsToString(null === (xx = Sx()) || void 0 === xx ? void 0 : xx.documentation);
                  return Ex ? document.createTextNode(Ex) : null
                },
                apply: xx => {
                  xx.dispatch({
                    changes: {
                      from: hx,
                      to: Px,
                      insert: Zx
                    },
                    selection: {
                      anchor: hx + Zx.length
                    }
                  })
                }
              };
            return AE.set(dx, {
              details: Sx,
              whenVisible: fx,
              knownType: Kx,
              typeKey: `${Hx.name}\0${null!==(cx=Hx.source)&&void 0!==cx?cx:""}`
            }), dx
          }))
        }
      }
    }
    const QE = {
      position: 80,
      render(xx) {
        const Ex = AE.get(xx);
        if (!Ex) return null;
        const Hx = document.createElement("span");
        return Hx.className = "cm-completionDetail", Hx.textContent = Ex.knownType.get(Ex.typeKey) || "\xa0", Ex.whenVisible(Hx, (() => {
          const xx = Ex.details();
          if (xx) {
            const Kx = jx().displayPartsToString(xx.displayParts);
            Ex.knownType.set(Ex.typeKey, Kx), Hx.textContent = Kx || "\xa0"
          }
        })), Hx
      }
    };
    class nE {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((xx => {
          for (const Kx of xx) {
            var Ex, Hx;
            if (Kx.isIntersecting) null === (Ex = this.observer) || void 0 === Ex || Ex.unobserve(Kx.target), null === (Hx = this.callbacks.get(Kx.target)) || void 0 === Hx || Hx()
          }
        })), this.whenVisible = (xx, Ex) => {
          this.observer ? (this.callbacks.set(xx, Ex), this.observer.observe(xx)) : Ex()
        }
      }
      disconnect() {
        var xx;
        null === (xx = this.observer) || void 0 === xx || xx.disconnect()
      }
    }
    var wE = Hx(1482);
    const DE = new Set(["(", "{", "[", "<"]),
      FE = new Set([")", "}", "]", ">"]),
      XE = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function qE(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function Hx(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Kx = [];
        for (const rx of xx) {
          let xx;
          xx = "punctuation" === rx.kind ? XE.text : "parameterName" === rx.kind ? XE.parameterName : Ex, Kx.push({
            str: rx.text,
            style: {
              color: xx,
              opacity: Hx ? .5 : void 0
            }
          })
        }
        return Kx
      }
      const Kx = [];
      if (Kx.push(...Hx(xx.prefixDisplayParts, XE.text)), xx.parameters.length > 0) {
        Kx.push("\n");
        for (let rx = 0; rx < xx.parameters.length; rx++) {
          const vx = xx.parameters[rx];
          Kx.push("\t"), Kx.push(...Hx(vx.displayParts, XE.parameter, null !== Ex && rx !== Ex)), Kx.push("\n")
        }
      }
      return Kx.push(...Hx(xx.suffixDisplayParts, XE.suffix)), xx.documentation && (Kx.push("\n\n"), Kx.push(...Hx(xx.documentation, XE.docs))), Kx
    }
    var gE = function(xx) {
      return xx[xx.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", xx[xx.DuplicateIdentifier = 2300] = "DuplicateIdentifier", xx
    }(gE || {});
    const VE = new Set([gE.DuplicateIdentifier]),
      IE = new Set([gE.VariableDefinedElsewhere]),
      lE = new Set([]),
      yE = "/index.js";

    function UE(xx) {
      return "/" + xx
    }

    function kE(xx) {
      return !!xx && ((0, ax.l)(xx) || (0, ax.k)(xx))
    }

    function ME(xx, Ex, Hx) {
      return () => {
        let Kx = [...Ex.languageService.getSemanticDiagnostics(Hx), ...Ex.languageService.getSyntacticDiagnostics(Hx)];
        return Kx = Kx.filter((xx => !(0, Ax.F)(xx.start) && !(0, Ax.F)(xx.length) && !VE.has(xx.code))), xx || (Kx = Kx.filter((xx => !IE.has(xx.code)))), Kx.map((xx => ({
          from: xx.start,
          to: xx.start + xx.length,
          message: "string" === typeof xx.messageText ? xx.messageText : xx.messageText.messageText,
          severity: lE.has(xx.code) ? "warning" : "error"
        })))
      }
    }

    function JE(xx) {
      return Ex => {
        const Hx = document.createElement("div");
        Hx.className = "CodeEditorTooltip";
        let Kx = !1;
        return queueMicrotask((() => {
          Kx || (ox.render((0, wE.jsx)(hx.c, {
            text: xx
          }), Hx), Ex.requestMeasure())
        })), {
          dom: Hx,
          destroy() {
            Kx = !0, queueMicrotask((() => {
              ox.unmountComponentAtNode(Hx)
            }))
          }
        }
      }
    }

    function eE(xx, Ex, Hx) {
      return Kx => {
        var rx;
        if (!Ex) return [];
        const vx = null === (rx = Kx.selection.Ph[0]) || void 0 === rx ? void 0 : rx.head;
        if (void 0 === vx) return [];
        const Bx = xx.languageService.getSignatureHelpItems(Hx, vx, {});
        if (!Bx || !Bx.items.length) return [];
        const ox = Bx.applicableSpan.start - Bx.items[0].prefixDisplayParts.map((xx => xx.text)).join("").length,
          fx = Bx.applicableSpan.start,
          cx = Kx.doc.lineAt(vx),
          Tx = cx.from,
          px = Math.min(cx.to, vx);
        let hx, Px;
        return ox < Tx ? (hx = Tx, Px = px) : (hx = ox, Px = fx), [{
          pos: hx,
          end: Px,
          above: !1,
          create: JE(qE(Bx.items[0], Bx.argumentIndex))
        }]
      }
    }

    function mE(xx, Ex) {
      return (Hx, Kx, rx) => {
        const vx = xx.languageService.getQuickInfoAtPosition(Ex, Kx);
        if (!vx) return [];
        const Bx = vx.textSpan.start,
          ox = vx.textSpan.start + vx.textSpan.length;
        if (Kx < Bx || Kx >= ox) return [];
        if (vx.kind === jx().ScriptElementKind.memberFunctionElement || vx.kind === jx().ScriptElementKind.variableElement && "declare" === vx.kindModifiers) {
          const xx = vx.displayParts.findIndex((xx => "space" === xx.kind)); - 1 !== xx && (vx.displayParts = vx.displayParts.slice(xx));
          const Ex = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            Hx = vx.displayParts.findIndex((xx => "punctuation" === xx.kind && "(" === xx.text)); - 1 !== Hx && (Ex.prefixDisplayParts = vx.displayParts.slice(0, Hx + 1), vx.displayParts = vx.displayParts.slice(Hx + 1));
          const Kx = vx.displayParts.findLastIndex((xx => "punctuation" === xx.kind && ")" === xx.text)); - 1 !== Kx && (Ex.suffixDisplayParts = vx.displayParts.slice(Kx), vx.displayParts = vx.displayParts.slice(0, Kx));
          let rx = 0,
            fx = [];
          for (const Bx of vx.displayParts)
            if (DE.has(Bx.text) ? rx++ : FE.has(Bx.text) && rx--, "lineBreak" !== Bx.kind) {
              if ("space" === Bx.kind) {
                if (0 === fx.length) continue;
                fx.push({
                  kind: "space",
                  text: " "
                })
              } else fx.push(Bx);
              0 === rx && "," === Bx.text && (Ex.parameters.push({
                displayParts: fx
              }), fx = [])
            } return fx.length > 0 && Ex.parameters.push({
            displayParts: fx
          }), Ex.documentation = vx.documentation, [{
            pos: Bx,
            end: ox,
            above: !0,
            create: JE(qE(Ex))
          }]
        }
        const fx = [];
        for (const xx of vx.displayParts) fx.push({
          str: xx.text,
          style: {
            color: XE.text
          }
        });
        if (vx.documentation) {
          fx.push("\n\n");
          for (const xx of vx.documentation) fx.push({
            str: xx.text,
            style: {
              color: XE.docs
            }
          })
        }
        return [{
          pos: Bx,
          end: ox,
          above: !0,
          create: JE(fx)
        }]
      }
    }
    const LE = {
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
    const OE = vx.i.define(),
      WE = {
        lineNumbers: !0,
        tabSize: 4
      };

    function iE(xx) {
      let {
        isLobbyCode: Ex,
        code: Hx,
        onChange: ox,
        canEditCode: hx,
        setTemporaryMessage: Zx,
        onEscape: Ax,
        showTooltips: mx,
        lightMode: Lx,
        collabState: Wx,
        onRemoteDocChange: ix,
        files: zx,
        activePath: Nx,
        pluginName: sx,
        pluginFile: xE,
        pluginSource: HE,
        setActiveDocReplacer: KE,
        showAiHints: vE,
        canAiChangeCode: BE = hx
      } = xx;
      const [oE, fE] = (0, Bx.useState)(null), cE = null === Wx || void 0 === Wx ? void 0 : Wx.version, TE = null === Wx || void 0 === Wx ? void 0 : Wx.clientID, pE = (0, Bx.useRef)({
        isLobbyCode: Ex,
        files: zx,
        code: Hx,
        activePath: Nx
      }), hE = (0, Bx.useRef)(ix);
      hE.current = ix;
      const PE = (0, Bx.useRef)(null),
        ZE = (0, Bx.useRef)(Wx);
      ZE.current = Wx;
      const jE = (0, Bx.useRef)(null),
        dE = (0, Bx.useRef)(null),
        GE = (0, Bx.useRef)(null),
        uE = (0, Bx.useRef)(Ax);
      uE.current = Ax;
      const aE = (0, Bx.useRef)(Hx);
      aE.current = Hx;
      const AE = (0, Bx.useRef)(HE);
      AE.current = HE;
      const nE = function(xx, Ex, Hx, Kx) {
        return Hx ? `/plugin-preview/${Hx}/${null!==Kx&&void 0!==Kx?Kx:"index.ts"}` : xx ? UE(null !== Ex && void 0 !== Ex ? Ex : ux.e) : yE
      }(Ex, Nx, sx, xE);
      (0, Bx.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: xx,
            files: Ex,
            code: Hx,
            activePath: Kx
          } = pE.current, rx = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: jx().ModuleKind.ESNext,
            moduleResolution: jx().ModuleResolutionKind.Bundler,
            target: jx().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(Gx.f).map((xx => [xx.specifier, [xx.typesVfsPath]])))
            }
          }, vx = new Map, Bx = [];
          if (xx) {
            const xx = null !== Ex && void 0 !== Ex ? Ex : {
              [ux.e]: Hx || "\n"
            };
            for (const [Ex, Hx] of Object.entries(xx)) {
              const xx = UE(Ex);
              vx.set(xx, Hx || "\n"), Bx.push(xx)
            }
            const rx = UE(null !== Kx && void 0 !== Kx ? Kx : ux.e);
            vx.has(rx) ? vx.set(rx, Hx || "\n") : (vx.set(rx, Hx || "\n"), Bx.push(rx)), vx.set("/node_modules/@bloxd/index.d.ts", Tx.default), Bx.push("/node_modules/@bloxd/index.d.ts");
            for (const Ex of Object.values(Gx.f)) {
              vx.set(Ex.typesVfsPath, Ex.types), Bx.push(Ex.typesVfsPath);
              for (const [xx, Hx] of Object.entries(Ex.files)) {
                const Kx = `/plugin-preview/${Ex.name}/${xx}`;
                vx.set(Kx, Hx || "\n"), Bx.push(Kx)
              }
            }
          } else vx.set(yE, Hx || "\n"), Bx.push(yE);
          vx.set("/globals.d.ts", xx ? cx.d : fx.d), vx.set("/lib.d.ts", px.c), Bx.push("/globals.d.ts", "/lib.d.ts");
          const ox = Px.b(vx),
            hx = Px.e(ox, Bx, jx(), rx);
          fE({
            Mp: hx,
            fsMap: vx
          })
        }()
      }), []), (0, Bx.useEffect)((() => {
        var xx, Kx;
        if (!oE || !Ex) return;
        const {
          Mp: rx,
          fsMap: vx
        } = oE;
        if (function(xx, Ex, Hx) {
            const Kx = new Set;
            for (const [rx, vx] of Object.entries(Hx)) {
              const Hx = UE(rx);
              Kx.add(Hx);
              const Bx = vx || "\n";
              Ex.get(Hx) !== Bx && (Ex.set(Hx, Bx), tE(xx, Hx, Bx))
            }
            for (const rx of [...Ex.keys()]) "/globals.d.ts" === rx || "/lib.d.ts" === rx || rx.startsWith("/node_modules/") || rx.startsWith("/plugin-preview/") || Kx.has(rx) || (Ex.delete(rx), xx.getSourceFile(rx) && xx.deleteFile(rx))
          }(rx, vx, null !== zx && void 0 !== zx ? zx : {
            [ux.e]: Hx || "\n"
          }), sx) return void tE(rx, nE, HE || "\n");
        const Bx = null !== (xx = null === (Kx = PE.current) || void 0 === Kx ? void 0 : Kx.state.doc.toString()) && void 0 !== xx ? xx : Hx;
        tE(rx, nE, Bx || "\n")
      }), [zx, Nx, oE, sx, HE, nE, Hx, Ex]), (0, Bx.useEffect)((() => {
        if (!oE) return;
        const {
          Mp: xx
        } = oE;
        tE(xx, nE, (sx ? HE : Hx) || "\n")
      }), [Hx, sx, HE, nE, oE]), (0, Bx.useEffect)((() => () => {
        dE.current && (dE.current(), dE.current = null)
      }), []), (0, Bx.useEffect)((() => (KE(((xx, Ex) => {
        if (sx) return !1;
        const Hx = PE.current,
          Kx = ZE.current,
          rx = Kx ? (0, ax.s)(Kx.docKey) : null;
        if (!Hx || !Kx || jE.current !== Kx.clientID || xx !== rx) return !1;
        const vx = Hx.state.doc.toString();
        return vx !== Ex && Hx.dispatch({
          changes: {
            from: 0,
            to: vx.length,
            insert: Ex
          }
        }), !0
      })), () => {
        PE.current = null, jE.current = null, KE(null)
      })), [KE, sx]);
      const DE = Ex ? sx ? null : null !== Nx && void 0 !== Nx ? Nx : ux.e : SE.b,
        FE = EE(PE, DE);
      rE(PE, Zx), (0, tx.g)("FormatCode", (() => {
        if (!oE || !PE.current || sx) return;
        const {
          Mp: xx,
          fsMap: Hx
        } = oE, Kx = xx.getSourceFile(nE).getFullText();
        let rx = 0;
        if (Ex && zx)
          for (const [Ex, ox] of Object.entries(zx)) Ex !== (null !== Nx && void 0 !== Nx ? Nx : ux.e) && (rx += ox.length);
        const vx = function(xx, Ex, Hx, Kx, rx) {
          const vx = xx.languageService.getFormattingEditsForDocument(Kx, LE);
          if (!vx.length) return bx.b.error("Code is already formatted.");
          vx.sort(((xx, Ex) => Ex.span.start - xx.span.start));
          let Bx = xx.getSourceFile(Kx).getFullText();
          for (const ox of vx) Bx = Bx.slice(0, ox.span.start) + ox.NT + Bx.slice(ox.span.start + ox.span.length);
          return Bx !== (Hx ? (0, Rx.n)(Bx, rx) : (0, Rx.l)(Bx)) ? bx.b.error("Formatting the code will go beyond the character limit.") : bx.b.value(Bx)
        }(xx, 0, Ex, nE, rx);
        if (vx.isError()) return void Zx({
          message: vx.asError().message,
          type: "warning"
        });
        const Bx = vx.getValue();
        Bx && (PE.current.dispatch({
          changes: {
            from: 0,
            to: Kx.length,
            insert: Bx
          },
          selection: {
            anchor: Bx.length
          }
        }), tE(xx, nE, Bx), ox(Bx))
      }));
      const XE = (0, Bx.useMemo)((() => {
        if (!oE) return [];
        const {
          Mp: xx,
          fsMap: Hx
        } = oE;
        ! function(xx, Ex, Hx, Kx) {
          if (xx.getSourceFile(Hx)) return;
          const rx = Kx || "\n";
          Ex.set(Hx, rx), xx.createFile(Hx, rx)
        }(xx, Hx, nE, (sx ? AE.current : aE.current) || "\n");
        const Bx = Ex && kE(sx ? null !== xE && void 0 !== xE ? xE : "index.ts" : Nx),
          ox = [(0, rx.d)({
            jsx: !1,
            typescript: Bx
          }), vx.h.highest(vx.e.domEventHandlers({
            keydown: xx => (xx.stopPropagation(), !1)
          })), vx.h.lowest(vx.e.domEventHandlers({
            keydown: xx => "Escape" === xx.key && (uE.current(), !0)
          })), (0, Kx.c)({
            override: [bE(xx, nE)],
            addToOptions: [QE]
          }), wx.m.fromClass(class {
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
                (0, lx.ob)(this.view.state, xx) || (0, lx.P)(this.view, xx, yx) || this.scheduleParse()
              }), Ux))
            }
          }), ...Cx, vx.e.lineWrapping, vx.j.define({
            create: eE(xx, mx, nE),
            update(Ex, Hx) {
              const Kx = Hx.effects.some((xx => xx.is(OE)));
              return Hx.docChanged || Hx.selection || Kx ? (tE(xx, nE, Hx.state.doc.toString()), eE(xx, mx, nE)(Hx.state)) : Ex
            },
            provide: xx => vx.v.computeN([xx], (Ex => Ex.field(xx)))
          }), (0, vx.t)(mE(xx, nE)), (0, Sx.f)(ME(Ex, xx, nE)), vx.l.fromClass(class {
            constructor(xx) {
              this.view = xx, this.searchPanel = null
            }
            update(xx) {
              const Ex = xx.view.dom.querySelector(".cm-search");
              if (Ex !== this.searchPanel) {
                if (this.searchPanel = Ex, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (xx => {
                  "Escape" === xx.key && (0, Yx.d)(this.view), xx.stopPropagation()
                }))
              }
            }
          })];
        vE && !sx && ox.push(RE(Ex ? null !== Nx && void 0 !== Nx ? Nx : ux.e : SE.b, BE));
        const fx = ZE.current;
        if (fx && !sx) {
          ox.push(... function(xx, Ex, Hx, Kx, rx) {
            let vx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const Bx = (0, ax.s)(Hx),
              ox = wx.m.fromClass(class {
                constructor(xx) {
                  this.view = xx, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = Xx.l.subscribe("codeCollab", (xx => {
                    xx.docKey === Bx && xx.type === ax.f.Updates && (xx.updates ? this.applyUpdates(xx.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(xx) {
                  const Ex = JSON.parse(xx).map((xx => ({
                    clientID: xx.clientID,
                    changes: nx.ChangeSet.fromJSON(xx.changes)
                  })));
                  Ex.length > 0 && (this.view.dispatch((0, Qx.f)(this.view.state, Ex)), rx && rx(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(xx) {
                  vx && (xx.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const xx = (0, Qx.j)(this.view.state);
                  if (this.pushing || !xx.length) return;
                  const Ex = Date.now() - this.lastPushTime;
                  if (Ex < Ix) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), Ix - Ex)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), gx);
                  const Hx = (0, Qx.d)(this.view.state),
                    rx = xx.map((xx => ({
                      clientID: xx.clientID,
                      changes: xx.changes.toJSON()
                    }))),
                    vx = JSON.stringify(rx);
                  vx.length <= ax.g ? Dx.gameBridge.send("sendCodeCollab", {
                    KE: ax.d.Push,
                    rE: Bx,
                    vE: Hx,
                    cE: vx
                  }) : (0, qx.postJsonWithMetricsCookiesAndJsonResponse)(`${Kx.gsUrl}/code/collab-push`, Fx.i["collab-push"].toBuffer({
                    gameNameWithVariation: Kx.gameNameWithVariation,
                    lobbyName: Kx.lobbyName,
                    docKey: Bx,
                    version: Hx,
                    updates: vx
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
                  const xx = (0, Qx.d)(this.view.state);
                  (0, qx.postJsonWithMetricsCookiesAndJsonResponse)(`${Kx.gsUrl}/code/collab-pull`, Fx.i["collab-pull"].toBuffer({
                    gameNameWithVariation: Kx.gameNameWithVariation,
                    lobbyName: Kx.lobbyName,
                    docKey: Bx,
                    fromVersion: xx
                  }), {
                    retries: 1
                  }).then((xx => {
                    this.destroyed || (xx.fullDoc ? Xx.l.ap("codeCollabRejoin", {
                      docKey: Bx,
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
                  if (xx - this.lastCursorSent < Vx) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), Vx)));
                  this.lastCursorSent = xx;
                  const Ex = this.view.state.selection.main;
                  Dx.gameBridge.send("sendCodeCollab", {
                    KE: ax.d.Cursor,
                    rE: Bx,
                    PE: Ex.anchor,
                    ZE: Ex.head
                  })
                }
                destroy() {
                  this.destroyed = !0, Xx.l.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, Qx.b)({
              startVersion: xx,
              clientID: Ex
            }), ox]
          }(cE, TE, fx.docKey, fx.httpConfig, (xx => {
            var Ex;
            null === (Ex = hE.current) || void 0 === Ex || Ex.call(hE, xx)
          }), hx));
          const xx = function(xx, Ex) {
            const Hx = (0, ax.s)(xx);
            return {
              extensions: [Ox],
              connect(xx) {
                if (Ex) {
                  const Hx = Ex.map((xx => Mx.of({
                    playerId: xx.playerId,
                    playerName: xx.playerName,
                    colour: xx.colour,
                    anchor: xx.anchor,
                    head: xx.head,
                    lastMoved: Date.now()
                  })));
                  Hx.length > 0 && xx.dispatch({
                    effects: Hx
                  })
                }
                const Kx = Xx.l.subscribe("codeCollab", (Ex => {
                    if (Ex.docKey === Hx)
                      if (Ex.type === ax.f.RemoteCursor) xx.dispatch({
                        effects: Mx.of({
                          playerId: Ex.playerId,
                          playerName: Ex.playerName,
                          colour: Ex.colour,
                          anchor: Ex.anchor,
                          head: Ex.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (Ex.type === ax.f.Presence) {
                      const Hx = JSON.parse(Ex.peers),
                        Kx = new Set(Hx.map((xx => xx.playerId))),
                        rx = xx.state.field(Ox),
                        vx = [];
                      for (const [xx] of rx.cursors) Kx.has(xx) || vx.push(Jx.of(xx));
                      vx.length > 0 && xx.dispatch({
                        effects: vx
                      })
                    }
                  })),
                  rx = setInterval((() => {
                    xx.dom.isConnected ? xx.dispatch({
                      effects: ex.of(Date.now())
                    }) : clearInterval(rx)
                  }), kx);
                return () => {
                  Xx.l.unsubscribe(Kx), clearInterval(rx)
                }
              }
            }
          }(fx.docKey, fx.existingCursors);
          ox.push(...xx.extensions), GE.current = xx.connect
        } else GE.current = null;
        return ox
      }), [Ex, oE, mx, cE, TE, nE, Nx, sx, xE, hx, vE, BE]);
      if (!oE || !Wx && !sx) return (0, wE.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, wE.jsx)(dx.d, {})
      });
      const qE = sx ? `plugin-${sx}-${null!==xE&&void 0!==xE?xE:"index.ts"}` : Wx ? `collab-${Wx.clientID}` : `local-${Ex}`;
      return (0, wE.jsx)(vx.p, {
        value: sx ? null !== HE && void 0 !== HE ? HE : "" : Hx,
        onChange: ox,
        extensions: XE,
        className: "CodeEditorContent",
        theme: Lx ? YE : "dark",
        editable: hx && !sx,
        basicSetup: WE,
        onCreateEditor: xx => {
          var Ex;
          PE.current = xx, jE.current = null !== (Ex = null === Wx || void 0 === Wx ? void 0 : Wx.clientID) && void 0 !== Ex ? Ex : null, FE(xx), dE.current && dE.current(), GE.current && (dE.current = GE.current(xx))
        }
      }, qE)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);