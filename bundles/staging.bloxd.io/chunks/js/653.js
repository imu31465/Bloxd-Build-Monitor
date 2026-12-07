export const id = 653;
export const ids = [653];
export const modules = {
  56580: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => Ep
    });
    var Zx = gx(56582),
      Px = gx(56626),
      Ux = gx(56633),
      bx = gx(74),
      Fx = gx(92),
      fx = gx(56655),
      zx = gx(56663),
      kx = gx(6793),
      sx = gx(56669),
      ax = gx(2357),
      wx = gx(56671),
      Nx = gx(56680),
      lx = gx.n(Nx),
      Ix = gx(56642),
      cx = gx(56647),
      vx = gx(1780),
      dx = gx(40383),
      Yx = gx(792),
      qx = gx(3874),
      hx = gx(39382),
      nx = gx(1764),
      ox = gx(757),
      Lx = gx(1471),
      Tx = gx(56737),
      Cx = gx(56585),
      Hx = gx(56594),
      Bx = gx(2406),
      ex = gx(3107),
      Xx = gx(32),
      yx = gx(1376);
    const Dx = 1e4,
      Jx = 250,
      Qx = 250;
    var Kx = gx(56608);
    const Wx = 50,
      tx = 100;
    const Ox = 2e3,
      Vx = Cx.D.define(),
      Mx = Cx.D.define(),
      Gx = Cx.D.define();
    class Sx extends Hx.o {
      constructor(xx, px, gx) {
        super(), this.colour = xx, this.playerName = px, this.showName = gx
      }
      toDOM() {
        const xx = document.createElement("span");
        xx.className = "cm-remote-cursor-wrapper", xx.style.borderLeftColor = this.colour;
        const px = document.createElement("span");
        if (px.className = "cm-remote-cursor", px.style.borderLeftColor = this.colour, xx.appendChild(px), this.showName) {
          const px = document.createElement("span");
          px.className = "cm-remote-cursor-name", px.style.backgroundColor = this.colour, px.textContent = this.playerName, xx.appendChild(px)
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

    function ux(xx, px) {
      const gx = [],
        Zx = [];
      for (const [, bx] of xx) {
        const xx = px - bx.lastMoved < Ox;
        if (gx.push({
            pos: bx.head,
            decoration: Hx.d.widget({
              widget: new Sx(bx.colour, bx.playerName, xx),
              side: 1
            })
          }), bx.anchor !== bx.head) {
          const xx = Math.min(bx.anchor, bx.head),
            px = Math.max(bx.anchor, bx.head);
          Zx.push({
            from: xx,
            to: px,
            decoration: Hx.d.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${bx.colour}33`
              }
            })
          })
        }
      }
      const Px = new Cx.w,
        Ux = [];
      for (const bx of gx) Ux.push({
        bias: 1,
        deco: bx.decoration,
        from: bx.pos,
        to: bx.pos
      });
      for (const bx of Zx) Ux.push({
        bias: 0,
        deco: bx.decoration,
        from: bx.from,
        to: bx.to
      });
      Ux.sort(((xx, px) => xx.from - px.from || xx.deco.startSide - px.deco.startSide || xx.bias - px.bias));
      for (const bx of Ux) Px.add(bx.from, bx.to, bx.deco);
      return Px.finish()
    }
    const ix = Cx.F.define({
      create: () => ({
        cursors: new Map,
        UZ: Hx.d.none
      }),
      update(xx, px) {
        let gx = xx.cursors,
          Zx = !1;
        if (px.docChanged) {
          const xx = new Map;
          for (const [Zx, Px] of gx) xx.set(Zx, {
            ...Px,
            anchor: px.changes.mapPos(Px.anchor, 1),
            head: px.changes.mapPos(Px.head, 1)
          });
          gx = xx, Zx = !0
        }
        for (const Px of px.effects)
          if (Px.is(Vx)) {
            if (!Number.isInteger(Px.value.anchor) || !Number.isInteger(Px.value.head)) {
              console.warn(`Code Editor: ignored player ${Px.value.playerId}'s cursor at ${Px.value.anchor}-${Px.value.head}`);
              continue
            }
            const Ux = px.state.doc.length,
              bx = {
                ...Px.value,
                anchor: Math.min(Px.value.anchor, Ux),
                head: Math.min(Px.value.head, Ux)
              };
            gx === xx.cursors && (gx = new Map(gx)), gx.set(bx.playerId, bx), Zx = !0
          } else Px.is(Mx) ? gx.has(Px.value) && (gx === xx.cursors && (gx = new Map(gx)), gx.delete(Px.value), Zx = !0) : Px.is(Gx) && (Zx = !0);
        return Zx ? {
          cursors: gx,
          UZ: ux(gx, Date.now())
        } : xx
      },
      provide: xx => Hx.j.UZ.from(xx, (xx => xx.UZ))
    });
    const rx = Cx.D.define(),
      mx = Hx.d.mark({
        class: "CodeInsertFlash"
      }),
      Ex = Cx.F.define({
        create: () => Hx.d.none,
        update(xx, px) {
          let gx = xx.map(px.changes);
          for (const Zx of px.effects) Zx.is(rx) && (gx = Zx.value ? Hx.d.set(mx.range(Zx.value.from, Zx.value.to)) : Hx.d.none);
          return gx
        },
        provide: xx => Hx.j.UZ.from(xx)
      }),
      jx = Cx.F.define({
        create: () => !1,
        update: (xx, px) => xx || void 0 !== px.annotation(Cx.L.userEvent) && !px.annotation(Cx.L.remote)
      }),
      Rx = [Ex, jx];

    function Ax(xx) {
      return xx.field(jx)
    }
    const xp = 3e4;

    function pp(xx, px) {
      const gx = (0, bx.useRef)(null);
      (0, bx.useEffect)((() => {
        var xx;
        (null === (xx = gx.current) || void 0 === xx ? void 0 : xx.path) !== px && (gx.current = null)
      }), [px]);
      const Zx = xx => {
        var Zx;
        const Px = gx.current;
        if (null === xx || void 0 === xx || !xx.dom.isConnected || !Px || Px.path !== px) return;
        gx.current = null;
        const {
          gs: bx
        } = Px;
        if (bx && null !== bx.text && performance.now() - bx.at < xp) {
          const px = function(xx, px) {
            if (xx === px) return null;
            const gx = Math.min(xx.length, px.length);
            let Zx = 0;
            for (; Zx < gx && xx[Zx] === px[Zx];) Zx++;
            let Px = 0;
            for (; Px < gx - Zx && xx[xx.length - 1 - Px] === px[px.length - 1 - Px];) Px++;
            return {
              from: Zx,
              to: xx.length - Px,
              insert: px.slice(Zx, px.length - Px)
            }
          }(xx.state.doc.toString(), bx.text);
          null !== px && xx.dispatch({
            changes: px,
            userEvent: bx.placed ? "input" : void 0
          })
        }
        const {
          doc: Fx
        } = xx.state, fx = Fx.line(Math.min(Math.max(Px.line, 1), Fx.lines)), zx = fx.from + Math.min(null !== (Zx = Px.column) && void 0 !== Zx ? Zx : 0, fx.length);
        xx.dispatch({
          selection: {
            anchor: zx
          },
          effects: Ux.b.scrollIntoView(zx, {
            y: "center"
          }),
          userEvent: null !== bx && void 0 !== bx && bx.placed ? "select" : void 0
        }), !1 !== (null === bx || void 0 === bx ? void 0 : bx.focused) && xx.focus()
      };
      return (0, nx.g)("CodeEditorGoToLine", (px => {
        gx.current = px, Zx(xx.current)
      })), (0, nx.g)("CodeEditorKeepEdits", (() => {
        const Zx = xx.current;
        if (null === Zx || !Zx.dom.isConnected || null === px) return;
        const {
          doc: Px,
          selection: Ux
        } = Zx.state, {
          head: bx
        } = Ux.main, Fx = Px.lineAt(bx), fx = {
          text: (0, Tx.m)(Zx.state).length > 0 ? Px.toString() : null,
          at: performance.now(),
          focused: Zx.hasFocus,
          placed: Ax(Zx.state)
        };
        gx.current = {
          path: px,
          line: Fx.number,
          column: bx - Fx.from,
          gs: fx
        }
      })), xx => {
        var Px;
        const Ux = gx.current;
        !1 === (null === Ux || void 0 === Ux || null === (Px = Ux.gs) || void 0 === Px ? void 0 : Px.focused) && Ux.path === px || xx.focus(), Zx(xx)
      }
    }
    var gp = gx(5864),
      Zp = gx(1429);

    function Pp(xx, px) {
      const {
        t: gx
      } = (0, Zp.D)();
      (0, nx.g)("CodeEditorInsertText", (Zx => {
        let {
          text: Px,
          focus: Ux
        } = Zx;
        const bx = xx.current,
          Fx = null !== bx && void 0 !== bx && bx.dom.isConnected ? function(xx, px) {
            if (!Ax(xx)) return null;
            const {
              from: gx,
              to: Zx
            } = xx.selection.main, Px = gx + px.length;
            return {
              changes: {
                from: gx,
                to: Zx,
                insert: px
              },
              selection: {
                anchor: Px
              },
              effects: [Hx.j.scrollIntoView(Px, {
                y: "center"
              }), rx.of({
                from: gx,
                to: Px
              })],
              userEvent: "input"
            }
          }(bx.state, Px) : null;
        null !== bx && null !== Fx ? (bx.dispatch(Fx), Ux && bx.focus(), setTimeout((() => {
          bx.dom.isConnected && bx.dispatch({
            effects: rx.of(null)
          })
        }), 1500)) : (0, gp.c)(Px).then((() => {
          px({
            message: gx("codeEditorWorld:pickCopied", {
              coords: Px
            }),
            type: "success"
          })
        }), (xx => {
          console.error("Pick could not copy the coordinates", xx), px({
            message: gx("codeEditorWorld:pickPlaceCursor", {
              coords: Px
            }),
            type: "warning"
          })
        }))
      }))
    }
    var Up = gx(56620);
    const bp = "#e45649",
      Fp = "#383a42",
      fp = "#696c77",
      zp = "#986801",
      kp = "#e5e5e6",
      sp = "#fafafa",
      ap = "#eaeaeb",
      wp = "#526fff",
      Np = Hx.j.theme({
        "&": {
          color: Fp,
          backgroundColor: sp
        },
        ".cm-content": {
          caretColor: wp
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: wp
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: Fp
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
          backgroundColor: sp,
          color: fp,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: kp
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: ap
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: ap,
          borderBottomColor: ap
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: kp,
            color: Fp
          }
        }
      }, {
        dark: !1
      }),
      lp = Kx.b.define([{
        tag: Up.j.keyword,
        color: "#a626a4"
      }, {
        tag: [Up.j.name, Up.j.deleted, Up.j.character, Up.j.propertyName, Up.j.macroName],
        color: bp
      }, {
        tag: [Up.j.function(Up.j.variableName), Up.j.labelName],
        color: "#4078f2"
      }, {
        tag: [Up.j.color, Up.j.constant(Up.j.name), Up.j.standard(Up.j.name)],
        color: zp
      }, {
        tag: [Up.j.definition(Up.j.name), Up.j.separator],
        color: Fp
      }, {
        tag: [Up.j.typeName, Up.j.className, Up.j.number, Up.j.changed, Up.j.annotation, Up.j.modifier, Up.j.self, Up.j.namespace],
        color: "#c18401"
      }, {
        tag: [Up.j.operator, Up.j.operatorKeyword, Up.j.url, Up.j.escape, Up.j.regexp, Up.j.link, Up.j.special(Up.j.string)],
        color: "#0184bc"
      }, {
        tag: [Up.j.meta, Up.j.comment],
        color: fp
      }, {
        tag: Up.j.strong,
        fontWeight: "bold"
      }, {
        tag: Up.j.emphasis,
        fontStyle: "italic"
      }, {
        tag: Up.j.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Up.j.link,
        color: fp,
        textDecoration: "underline"
      }, {
        tag: Up.j.heading,
        fontWeight: "bold",
        color: bp
      }, {
        tag: [Up.j.atom, Up.j.bool, Up.j.special(Up.j.variableName)],
        color: zp
      }, {
        tag: [Up.j.processingInstruction, Up.j.string, Up.j.inserted],
        color: "#50a14f"
      }, {
        tag: Up.j.invalid,
        color: "#000000"
      }]),
      Ip = [Np, (0, Kx.db)(lp)];
    var cp = gx(40473),
      vp = gx(56744);
    const dp = Ux.h.define(),
      Yp = Ux.i.define({
        create: () => !1,
        update(xx, px) {
          for (const gx of px.effects) gx.is(dp) && (xx = gx.value);
          return xx
        }
      }),
      qp = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function hp(xx, px) {
      return [Yp, Ux.j.fromClass(class {
        constructor(xx) {
          this.view = xx, this.onDown = xx => {
            const px = xx.target instanceof Element && null !== xx.target.closest(".cm-tooltip");
            0 !== xx.button || px || this.view.state.field(Yp) || this.view.dispatch({
              effects: dp.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(Yp) && this.view.dispatch({
              effects: dp.of(!1)
            })
          }, xx.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), Ux.p.compute(["selection", Yp], (gx => function(xx, px, gx) {
        const Zx = xx.selection.main;
        return Zx.empty || xx.field(Yp) || xx.sliceDoc(Zx.from, Zx.to).trim().length < 2 ? null : {
          pos: Zx.from,
          above: !0,
          create: xx => {
            const Zx = document.createElement("div");
            Zx.className = "CodeSelectionActions", Zx.setAttribute("role", "toolbar"), Zx.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: Px,
                label: Ux
              }
              of qp) {
              if (!gx && "explain" !== Px) continue;
              const bx = document.createElement("button");
              bx.type = "button", bx.textContent = Ux, "change" !== Px && (bx.title = vp.e, bx.dataset.asksAi = "true"), bx.addEventListener("mousedown", (xx => {
                xx.preventDefault()
              })), bx.addEventListener("click", (() => {
                const gx = xx.state.selection.main;
                if (gx.empty) return;
                const Zx = {
                  action: Px,
                  path: px,
                  fromLine: xx.state.doc.lineAt(gx.from).number,
                  toLine: xx.state.doc.lineAt(gx.to > gx.from && xx.state.doc.lineAt(gx.to).from === gx.to ? gx.to - 1 : gx.to).number,
                  text: xx.state.sliceDoc(gx.from, gx.to)
                };
                Xx.m.Ak("WorldCodeAiSelection", Zx), xx.dispatch({
                  selection: {
                    anchor: gx.to
                  }
                })
              })), Zx.appendChild(bx)
            }
            return {
              dom: Zx
            }
          }
        }
      }(gx, xx, px)))]
    }

    function np(xx, px, gx) {
      const Zx = gx || "\n",
        Px = xx.getSourceFile(px);
      (null === Px || void 0 === Px ? void 0 : Px.text) !== Zx && (Px && xx.deleteFile(px), xx.createFile(px, Zx))
    }
    const op = new WeakMap;

    function Lp(xx, px) {
      let gx;
      const Zx = new Map;
      return Px => {
        var Ux, bx, Fx;
        null === (Ux = gx) || void 0 === Ux || Ux.disconnect(), gx = new Cp;
        const fx = gx.whenVisible,
          zx = xx.languageService.getCompletionsAtPosition(px, Px.pos, {}),
          kx = xx.getSourceFile(px);
        if (!zx) return {
          from: Px.pos,
          options: []
        };
        let sx = null !== (bx = null === (Fx = zx.optionalReplacementSpan) || void 0 === Fx ? void 0 : Fx.start) && void 0 !== bx ? bx : Px.pos;
        if (!zx.optionalReplacementSpan) {
          const xx = Px.state.doc.sliceString(0, Px.pos);
          for (; sx > 0 && /[\w$]/.test(xx[sx - 1]);) sx--
        }
        const ax = zx.entries.filter((xx => xx.kind !== lx().ScriptElementKind.warning));
        return {
          from: sx,
          options: ax.map((gx => {
            var Ux, bx, Fx, zx;
            const ax = null !== (Ux = null === (bx = gx.replacementSpan) || void 0 === bx ? void 0 : bx.start) && void 0 !== Ux ? Ux : sx,
              wx = gx.replacementSpan ? gx.replacementSpan.start + gx.replacementSpan.length : Px.pos,
              Nx = null !== (Fx = gx.insertText) && void 0 !== Fx ? Fx : gx.name;
            let Ix;
            const cx = () => (Ix || xx.getSourceFile(px) !== kx || (Ix = xx.languageService.getCompletionEntryDetails(px, Px.pos, gx.name, {}, gx.source, {}, gx.data)), Ix),
              vx = {
                label: gx.name,
                info: () => {
                  var xx;
                  const px = lx().displayPartsToString(null === (xx = cx()) || void 0 === xx ? void 0 : xx.documentation);
                  return px ? document.createTextNode(px) : null
                },
                apply: xx => {
                  xx.dispatch({
                    changes: {
                      from: ax,
                      to: wx,
                      insert: Nx
                    },
                    selection: {
                      anchor: ax + Nx.length
                    }
                  })
                }
              };
            return op.set(vx, {
              details: cx,
              whenVisible: fx,
              knownType: Zx,
              typeKey: `${gx.name}\0${null!==(zx=gx.source)&&void 0!==zx?zx:""}`
            }), vx
          }))
        }
      }
    }
    const Tp = {
      position: 80,
      render(xx) {
        const px = op.get(xx);
        if (!px) return null;
        const gx = document.createElement("span");
        return gx.className = "cm-completionDetail", gx.textContent = px.knownType.get(px.typeKey) || "\xa0", px.whenVisible(gx, (() => {
          const xx = px.details();
          if (xx) {
            const Zx = lx().displayPartsToString(xx.displayParts);
            px.knownType.set(px.typeKey, Zx), gx.textContent = Zx || "\xa0"
          }
        })), gx
      }
    };
    class Cp {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((xx => {
          for (const Zx of xx) {
            var px, gx;
            if (Zx.isIntersecting) null === (px = this.observer) || void 0 === px || px.unobserve(Zx.target), null === (gx = this.callbacks.get(Zx.target)) || void 0 === gx || gx()
          }
        })), this.whenVisible = (xx, px) => {
          this.observer ? (this.callbacks.set(xx, px), this.observer.observe(xx)) : px()
        }
      }
      disconnect() {
        var xx;
        null === (xx = this.observer) || void 0 === xx || xx.disconnect()
      }
    }
    var Hp = gx(1526);
    const Bp = new Set(["(", "{", "[", "<"]),
      ep = new Set([")", "}", "]", ">"]),
      Xp = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function yp(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function gx(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Zx = [];
        for (const Px of xx) {
          let xx;
          xx = "punctuation" === Px.kind ? Xp.text : "parameterName" === Px.kind ? Xp.parameterName : px, Zx.push({
            str: Px.text,
            style: {
              color: xx,
              opacity: gx ? .5 : void 0
            }
          })
        }
        return Zx
      }
      const Zx = [];
      if (Zx.push(...gx(xx.prefixDisplayParts, Xp.text)), xx.parameters.length > 0) {
        Zx.push("\n");
        for (let Px = 0; Px < xx.parameters.length; Px++) {
          const Ux = xx.parameters[Px];
          Zx.push("\t"), Zx.push(...gx(Ux.displayParts, Xp.parameter, null !== px && Px !== px)), Zx.push("\n")
        }
      }
      return Zx.push(...gx(xx.suffixDisplayParts, Xp.suffix)), xx.documentation && (Zx.push("\n\n"), Zx.push(...gx(xx.documentation, Xp.docs))), Zx
    }
    var Dp = function(xx) {
      return xx[xx.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", xx[xx.DuplicateIdentifier = 2300] = "DuplicateIdentifier", xx
    }(Dp || {});
    const Jp = new Set([Dp.DuplicateIdentifier]),
      Qp = new Set([Dp.VariableDefinedElsewhere]),
      Kp = new Set([]),
      Wp = "/index.js";

    function tp(xx) {
      return "/" + xx
    }

    function Op(xx) {
      return !!xx && ((0, qx.t)(xx) || (0, qx.r)(xx))
    }

    function Vp(xx, px, gx) {
      return () => {
        let Zx = [...px.languageService.getSemanticDiagnostics(gx), ...px.languageService.getSyntacticDiagnostics(gx)];
        return Zx = Zx.filter((xx => !(0, ox.P)(xx.start) && !(0, ox.P)(xx.length) && !Jp.has(xx.code))), xx || (Zx = Zx.filter((xx => !Qp.has(xx.code)))), Zx.map((xx => ({
          from: xx.start,
          to: xx.start + xx.length,
          message: "string" === typeof xx.messageText ? xx.messageText : xx.messageText.messageText,
          severity: Kp.has(xx.code) ? "warning" : "error"
        })))
      }
    }

    function Mp(xx) {
      return px => {
        const gx = document.createElement("div");
        gx.className = "CodeEditorTooltip";
        let Zx = !1;
        return queueMicrotask((() => {
          Zx || (Fx.render((0, Hp.jsx)(ax.e, {
            text: xx
          }), gx), px.requestMeasure())
        })), {
          dom: gx,
          destroy() {
            Zx = !0, queueMicrotask((() => {
              Fx.unmountComponentAtNode(gx)
            }))
          }
        }
      }
    }

    function Gp(xx, px, gx) {
      return Zx => {
        var Px;
        if (!px) return [];
        const Ux = null === (Px = Zx.selection.hI[0]) || void 0 === Px ? void 0 : Px.head;
        if (void 0 === Ux) return [];
        const bx = xx.languageService.getSignatureHelpItems(gx, Ux, {});
        if (!bx || !bx.items.length) return [];
        const Fx = bx.applicableSpan.start - bx.items[0].prefixDisplayParts.map((xx => xx.text)).join("").length,
          fx = bx.applicableSpan.start,
          zx = Zx.doc.lineAt(Ux),
          kx = zx.from,
          sx = Math.min(zx.to, Ux);
        let ax, wx;
        return Fx < kx ? (ax = kx, wx = sx) : (ax = Fx, wx = fx), [{
          pos: ax,
          end: wx,
          above: !1,
          create: Mp(yp(bx.items[0], bx.argumentIndex))
        }]
      }
    }

    function Sp(xx, px) {
      return (gx, Zx, Px) => {
        const Ux = xx.languageService.getQuickInfoAtPosition(px, Zx);
        if (!Ux) return [];
        const bx = Ux.textSpan.start,
          Fx = Ux.textSpan.start + Ux.textSpan.length;
        if (Zx < bx || Zx >= Fx) return [];
        if (Ux.kind === lx().ScriptElementKind.memberFunctionElement || Ux.kind === lx().ScriptElementKind.variableElement && "declare" === Ux.kindModifiers) {
          const xx = Ux.displayParts.findIndex((xx => "space" === xx.kind)); - 1 !== xx && (Ux.displayParts = Ux.displayParts.slice(xx));
          const px = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            gx = Ux.displayParts.findIndex((xx => "punctuation" === xx.kind && "(" === xx.text)); - 1 !== gx && (px.prefixDisplayParts = Ux.displayParts.slice(0, gx + 1), Ux.displayParts = Ux.displayParts.slice(gx + 1));
          const Zx = Ux.displayParts.findLastIndex((xx => "punctuation" === xx.kind && ")" === xx.text)); - 1 !== Zx && (px.suffixDisplayParts = Ux.displayParts.slice(Zx), Ux.displayParts = Ux.displayParts.slice(0, Zx));
          let Px = 0,
            fx = [];
          for (const bx of Ux.displayParts)
            if (Bp.has(bx.text) ? Px++ : ep.has(bx.text) && Px--, "lineBreak" !== bx.kind) {
              if ("space" === bx.kind) {
                if (0 === fx.length) continue;
                fx.push({
                  kind: "space",
                  text: " "
                })
              } else fx.push(bx);
              0 === Px && "," === bx.text && (px.parameters.push({
                displayParts: fx
              }), fx = [])
            } return fx.length > 0 && px.parameters.push({
            displayParts: fx
          }), px.documentation = Ux.documentation, [{
            pos: bx,
            end: Fx,
            above: !0,
            create: Mp(yp(px))
          }]
        }
        const fx = [];
        for (const xx of Ux.displayParts) fx.push({
          str: xx.text,
          style: {
            color: Xp.text
          }
        });
        if (Ux.documentation) {
          fx.push("\n\n");
          for (const xx of Ux.documentation) fx.push({
            str: xx.text,
            style: {
              color: Xp.docs
            }
          })
        }
        return [{
          pos: bx,
          end: Fx,
          above: !0,
          create: Mp(fx)
        }]
      }
    }
    const ip = {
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
      semicolons: lx().SemicolonPreference.Insert
    };
    const rp = Ux.h.define(),
      mp = {
        lineNumbers: !0,
        tabSize: 4
      };

    function Ep(xx) {
      let {
        isLobbyCode: px,
        code: gx,
        onChange: Fx,
        canEditCode: ax,
        setTemporaryMessage: Nx,
        close: ox,
        showTooltips: Sx,
        lightMode: ux,
        collabState: rx,
        onRemoteDocChange: mx,
        files: Ex,
        activePath: jx,
        pluginName: Ax,
        pluginFile: xp,
        pluginSource: gp,
        setActiveDocReplacer: Zp,
        showAiHints: Up,
        canAiChangeCode: bp = ax
      } = xx;
      const [Fp, fp] = (0, bx.useState)(null), zp = null === rx || void 0 === rx ? void 0 : rx.version, kp = null === rx || void 0 === rx ? void 0 : rx.clientID, sp = (0, bx.useRef)({
        isLobbyCode: px,
        files: Ex,
        code: gx,
        activePath: jx
      }), ap = (0, bx.useRef)(mx);
      ap.current = mx;
      const wp = (0, bx.useRef)(null),
        Np = (0, bx.useRef)(rx);
      Np.current = rx;
      const lp = (0, bx.useRef)(null),
        vp = (0, bx.useRef)(null),
        dp = (0, bx.useRef)(null),
        Yp = (0, bx.useRef)(ox);
      Yp.current = ox;
      const qp = (0, bx.useRef)(gx);
      qp.current = gx;
      const op = (0, bx.useRef)(gp);
      op.current = gp;
      const Cp = function(xx, px, gx, Zx) {
        return gx ? `/plugin-preview/${gx}/${null!==Zx&&void 0!==Zx?Zx:"index.ts"}` : xx ? tp(null !== px && void 0 !== px ? px : Yx.f) : Wp
      }(px, jx, Ax, xp);
      (0, bx.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: xx,
            files: px,
            code: gx,
            activePath: Zx
          } = sp.current, Px = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: lx().ModuleKind.ESNext,
            moduleResolution: lx().ModuleResolutionKind.Bundler,
            target: lx().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(dx.f).map((xx => [xx.specifier, [xx.typesVfsPath]])))
            }
          }, Ux = new Map, bx = [];
          if (xx) {
            const xx = null !== px && void 0 !== px ? px : {
              [Yx.f]: gx || "\n"
            };
            for (const [px, gx] of Object.entries(xx)) {
              const xx = tp(px);
              Ux.set(xx, gx || "\n"), bx.push(xx)
            }
            const Px = tp(null !== Zx && void 0 !== Zx ? Zx : Yx.f);
            Ux.has(Px) ? Ux.set(Px, gx || "\n") : (Ux.set(Px, gx || "\n"), bx.push(Px)), Ux.set("/node_modules/@bloxd/index.d.ts", kx.default), bx.push("/node_modules/@bloxd/index.d.ts");
            for (const px of Object.values(dx.f)) {
              Ux.set(px.typesVfsPath, px.types), bx.push(px.typesVfsPath);
              for (const [xx, gx] of Object.entries(px.files)) {
                const Zx = `/plugin-preview/${px.name}/${xx}`;
                Ux.set(Zx, gx || "\n"), bx.push(Zx)
              }
            }
          } else Ux.set(Wp, gx || "\n"), bx.push(Wp);
          Ux.set("/globals.d.ts", xx ? zx.b : fx.d), Ux.set("/lib.d.ts", sx.d), bx.push("/globals.d.ts", "/lib.d.ts");
          const Fx = wx.e(Ux),
            ax = wx.h(Fx, bx, lx(), Px);
          fp({
            Ys: ax,
            fsMap: Ux
          })
        }()
      }), []), (0, bx.useEffect)((() => {
        var xx, Zx;
        if (!Fp || !px) return;
        const {
          Ys: Px,
          fsMap: Ux
        } = Fp;
        if (function(xx, px, gx) {
            const Zx = new Set;
            for (const [Px, Ux] of Object.entries(gx)) {
              const gx = tp(Px);
              Zx.add(gx);
              const bx = Ux || "\n";
              px.get(gx) !== bx && (px.set(gx, bx), np(xx, gx, bx))
            }
            for (const Px of [...px.keys()]) "/globals.d.ts" === Px || "/lib.d.ts" === Px || Px.startsWith("/node_modules/") || Px.startsWith("/plugin-preview/") || Zx.has(Px) || (px.delete(Px), xx.getSourceFile(Px) && xx.deleteFile(Px))
          }(Px, Ux, null !== Ex && void 0 !== Ex ? Ex : {
            [Yx.f]: gx || "\n"
          }), Ax) return void np(Px, Cp, gp || "\n");
        const bx = null !== (xx = null === (Zx = wp.current) || void 0 === Zx ? void 0 : Zx.state.doc.toString()) && void 0 !== xx ? xx : gx;
        np(Px, Cp, bx || "\n")
      }), [Ex, jx, Fp, Ax, gp, Cp, gx, px]), (0, bx.useEffect)((() => {
        if (!Fp) return;
        const {
          Ys: xx
        } = Fp;
        np(xx, Cp, (Ax ? gp : gx) || "\n")
      }), [gx, Ax, gp, Cp, Fp]), (0, bx.useEffect)((() => () => {
        vp.current && (vp.current(), vp.current = null)
      }), []), (0, bx.useEffect)((() => (Zp(((xx, px) => {
        if (Ax) return !1;
        const gx = wp.current,
          Zx = Np.current,
          Px = Zx ? (0, qx.E)(Zx.docKey) : null;
        if (!gx || !Zx || lp.current !== Zx.clientID || xx !== Px) return !1;
        const Ux = gx.state.doc.toString();
        return Ux !== px && gx.dispatch({
          changes: {
            from: 0,
            to: Ux.length,
            insert: px
          }
        }), !0
      })), () => {
        wp.current = null, lp.current = null, Zp(null)
      })), [Zp, Ax]);
      const Bp = px ? Ax ? null : null !== jx && void 0 !== jx ? jx : Yx.f : cp.d,
        ep = pp(wp, Bp);
      Pp(wp, Nx), (0, nx.g)("FormatCode", (() => {
        if (!Fp || !wp.current || Ax) return;
        const {
          Ys: xx,
          fsMap: gx
        } = Fp, Zx = xx.getSourceFile(Cp).getFullText();
        let Px = 0;
        if (px && Ex)
          for (const [px, Fx] of Object.entries(Ex)) px !== (null !== jx && void 0 !== jx ? jx : Yx.f) && (Px += Fx.length);
        const Ux = function(xx, px, gx, Zx, Px) {
          const Ux = xx.languageService.getFormattingEditsForDocument(Zx, ip);
          if (!Ux.length) return Lx.b.error("Code is already formatted.");
          Ux.sort(((xx, px) => px.span.start - xx.span.start));
          let bx = xx.getSourceFile(Zx).getFullText();
          for (const Fx of Ux) bx = bx.slice(0, Fx.span.start) + Fx.ib + bx.slice(Fx.span.start + Fx.span.length);
          return bx !== (gx ? (0, hx.p)(bx, Px) : (0, hx.l)(bx)) ? Lx.b.error("Formatting the code will go beyond the character limit.") : Lx.b.value(bx)
        }(xx, 0, px, Cp, Px);
        if (Ux.isError()) return void Nx({
          message: Ux.asError().message,
          type: "warning"
        });
        const bx = Ux.getValue();
        bx && (wp.current.dispatch({
          changes: {
            from: 0,
            to: Zx.length,
            insert: bx
          },
          selection: {
            anchor: bx.length
          }
        }), np(xx, Cp, bx), Fx(bx))
      }));
      const Xp = (0, bx.useMemo)((() => {
        if (!Fp) return [];
        const {
          Ys: xx,
          fsMap: gx
        } = Fp;
        ! function(xx, px, gx, Zx) {
          if (xx.getSourceFile(gx)) return;
          const Px = Zx || "\n";
          px.set(gx, Px), xx.createFile(gx, Px)
        }(xx, gx, Cp, (Ax ? op.current : qp.current) || "\n");
        const bx = px && Op(Ax ? null !== xp && void 0 !== xp ? xp : "index.ts" : jx),
          Fx = [(0, Px.b)({
            jsx: !1,
            typescript: bx
          }), Ux.e.highest(Ux.b.domEventHandlers({
            keydown: xx => "Escape" === xx.key ? (Yp.current(), xx.stopPropagation(), !0) : (xx.stopPropagation(), !1)
          })), (0, Zx.b)({
            override: [Lp(xx, Cp)],
            addToOptions: [Tp]
          }), Hx.n.fromClass(class {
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
                (0, Kx.eb)(this.view.state, xx) || (0, Kx.O)(this.view, xx, Wx) || this.scheduleParse()
              }), tx))
            }
          }), ...Rx, Ux.b.lineWrapping, Ux.i.define({
            create: Gp(xx, Sx, Cp),
            update(px, gx) {
              const Zx = gx.effects.some((xx => xx.is(rp)));
              return gx.docChanged || gx.selection || Zx ? (np(xx, Cp, gx.state.doc.toString()), Gp(xx, Sx, Cp)(gx.state)) : px
            },
            provide: xx => Ux.p.computeN([xx], (px => px.field(xx)))
          }), (0, Ux.o)(Sp(xx, Cp)), (0, cx.g)(Vp(px, xx, Cp)), Ux.j.fromClass(class {
            constructor(xx) {
              this.view = xx, this.searchPanel = null
            }
            update(xx) {
              const px = xx.view.dom.querySelector(".cm-search");
              if (px !== this.searchPanel) {
                if (this.searchPanel = px, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (xx => {
                  "Escape" === xx.key && (0, Ix.e)(this.view), xx.stopPropagation()
                }))
              }
            }
          })];
        Up && !Ax && Fx.push(hp(px ? null !== jx && void 0 !== jx ? jx : Yx.f : cp.d, bp));
        const fx = Np.current;
        if (fx && !Ax) {
          Fx.push(... function(xx, px, gx, Zx, Px) {
            let Ux = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const bx = (0, qx.E)(gx),
              Fx = Hx.n.fromClass(class {
                constructor(xx) {
                  this.view = xx, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = Xx.m.subscribe("codeCollab", (xx => {
                    xx.docKey === bx && xx.type === qx.h.Updates && (xx.updates ? this.applyUpdates(xx.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(xx) {
                  const px = JSON.parse(xx).map((xx => ({
                    clientID: xx.clientID,
                    changes: Cx.ChangeSet.fromJSON(xx.changes)
                  })));
                  px.length > 0 && (this.view.dispatch((0, Tx.i)(this.view.state, px)), Px && Px(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(xx) {
                  Ux && (xx.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const xx = (0, Tx.m)(this.view.state);
                  if (this.pushing || !xx.length) return;
                  const px = Date.now() - this.lastPushTime;
                  if (px < Qx) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), Qx - px)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), Dx);
                  const gx = (0, Tx.f)(this.view.state),
                    Px = xx.map((xx => ({
                      clientID: xx.clientID,
                      changes: xx.changes.toJSON()
                    }))),
                    Ux = JSON.stringify(Px);
                  Ux.length <= qx.l ? Bx.gameBridge.send("sendCodeCollab", {
                    Yp: qx.e.Push,
                    qp: bx,
                    hp: gx,
                    Tp: Ux
                  }) : (0, yx.postJsonWithMetricsCookiesAndJsonResponse)(`${Zx.gsUrl}/code/collab-push`, ex.p["collab-push"].toBuffer({
                    gameNameWithVariation: Zx.gameNameWithVariation,
                    lobbyName: Zx.lobbyName,
                    docKey: bx,
                    version: gx,
                    updates: Ux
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
                  const xx = (0, Tx.f)(this.view.state);
                  (0, yx.postJsonWithMetricsCookiesAndJsonResponse)(`${Zx.gsUrl}/code/collab-pull`, ex.p["collab-pull"].toBuffer({
                    gameNameWithVariation: Zx.gameNameWithVariation,
                    lobbyName: Zx.lobbyName,
                    docKey: bx,
                    fromVersion: xx
                  }), {
                    retries: 1
                  }).then((xx => {
                    this.destroyed || (xx.fullDoc ? Xx.m.Ak("codeCollabRejoin", {
                      docKey: bx,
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
                  if (xx - this.lastCursorSent < Jx) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), Jx)));
                  this.lastCursorSent = xx;
                  const px = this.view.state.selection.main;
                  Bx.gameBridge.send("sendCodeCollab", {
                    Yp: qx.e.Cursor,
                    qp: bx,
                    ep: px.anchor,
                    Xp: px.head
                  })
                }
                destroy() {
                  this.destroyed = !0, Xx.m.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, Tx.b)({
              startVersion: xx,
              clientID: px
            }), Fx]
          }(zp, kp, fx.docKey, fx.httpConfig, (xx => {
            var px;
            null === (px = ap.current) || void 0 === px || px.call(ap, xx)
          }), ax));
          const xx = function(xx, px) {
            const gx = (0, qx.E)(xx);
            return {
              extensions: [ix],
              connect(xx) {
                if (px) {
                  const gx = px.map((xx => Vx.of({
                    playerId: xx.playerId,
                    playerName: xx.playerName,
                    colour: xx.colour,
                    anchor: xx.anchor,
                    head: xx.head,
                    lastMoved: Date.now()
                  })));
                  gx.length > 0 && xx.dispatch({
                    effects: gx
                  })
                }
                const Zx = Xx.m.subscribe("codeCollab", (px => {
                    if (px.docKey === gx)
                      if (px.type === qx.h.RemoteCursor) xx.dispatch({
                        effects: Vx.of({
                          playerId: px.playerId,
                          playerName: px.playerName,
                          colour: px.colour,
                          anchor: px.anchor,
                          head: px.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (px.type === qx.h.Presence) {
                      const gx = JSON.parse(px.peers),
                        Zx = new Set(gx.map((xx => xx.playerId))),
                        Px = xx.state.field(ix),
                        Ux = [];
                      for (const [xx] of Px.cursors) Zx.has(xx) || Ux.push(Mx.of(xx));
                      Ux.length > 0 && xx.dispatch({
                        effects: Ux
                      })
                    }
                  })),
                  Px = setInterval((() => {
                    xx.dom.isConnected ? xx.dispatch({
                      effects: Gx.of(Date.now())
                    }) : clearInterval(Px)
                  }), Ox);
                return () => {
                  Xx.m.unsubscribe(Zx), clearInterval(Px)
                }
              }
            }
          }(fx.docKey, fx.existingCursors);
          Fx.push(...xx.extensions), dp.current = xx.connect
        } else dp.current = null;
        return Fx
      }), [px, Fp, Sx, zp, kp, Cp, jx, Ax, xp, ax, Up, bp]);
      if (!Fp || !rx && !Ax) return (0, Hp.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, Hp.jsx)(vx.e, {})
      });
      const yp = Ax ? `plugin-${Ax}-${null!==xp&&void 0!==xp?xp:"index.ts"}` : rx ? `collab-${rx.clientID}` : `local-${px}`;
      return (0, Hp.jsx)(Ux.m, {
        value: Ax ? null !== gp && void 0 !== gp ? gp : "" : gx,
        onChange: Fx,
        extensions: Xp,
        className: "CodeEditorContent",
        theme: ux ? Ip : "dark",
        editable: ax && !Ax,
        basicSetup: mp,
        onCreateEditor: xx => {
          var px;
          wp.current = xx, lp.current = null !== (px = null === rx || void 0 === rx ? void 0 : rx.clientID) && void 0 !== px ? px : null, ep(xx), vp.current && vp.current(), dp.current && (vp.current = dp.current(xx))
        }
      }, yp)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);