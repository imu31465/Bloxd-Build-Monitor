export const id = 335;
export const ids = [335];
export const modules = {
  53356: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => Iw
    });
    var dT = NT(53364),
      yT = NT(53405),
      rT = NT(53411),
      xT = NT(78),
      YT = NT(93),
      GT = NT(53427),
      oT = NT(53431),
      VT = NT(7214),
      hT = NT(53436),
      mT = NT(2445),
      WT = NT(53440),
      BT = NT(53460),
      FT = NT.n(BT),
      RT = NT(53415),
      ST = NT(53423),
      AT = NT(1842),
      DT = NT(40629),
      MT = NT(757),
      uT = NT(4075),
      fT = NT(39686),
      kT = NT(1826),
      XT = NT(727),
      UT = NT(1466),
      lT = NT(53510),
      bT = NT(53370),
      gT = NT(53377),
      eT = NT(2496),
      LT = NT(3301),
      ET = NT(32),
      iT = NT(1345);
    const cT = 1e4,
      KT = 250,
      jT = 250;
    var PT = NT(53384);
    const qT = 50,
      zT = 100;
    const sT = 2e3,
      aT = bT.B.define(),
      pT = bT.B.define(),
      nT = bT.B.define();
    class vT extends gT.n {
      constructor(TT, wT, NT) {
        super(), this.colour = TT, this.playerName = wT, this.showName = NT
      }
      toDOM() {
        const TT = document.createElement("span");
        TT.className = "cm-remote-cursor-wrapper", TT.style.borderLeftColor = this.colour;
        const wT = document.createElement("span");
        if (wT.className = "cm-remote-cursor", wT.style.borderLeftColor = this.colour, TT.appendChild(wT), this.showName) {
          const wT = document.createElement("span");
          wT.className = "cm-remote-cursor-name", wT.style.backgroundColor = this.colour, wT.textContent = this.playerName, TT.appendChild(wT)
        }
        return TT
      }
      eq(TT) {
        return this.colour === TT.colour && this.playerName === TT.playerName && this.showName === TT.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function JT(TT, wT) {
      const NT = [],
        dT = [];
      for (const [, xT] of TT) {
        const TT = wT - xT.lastMoved < sT;
        if (NT.push({
            pos: xT.head,
            decoration: gT.c.widget({
              widget: new vT(xT.colour, xT.playerName, TT),
              side: 1
            })
          }), xT.anchor !== xT.head) {
          const TT = Math.min(xT.anchor, xT.head),
            wT = Math.max(xT.anchor, xT.head);
          dT.push({
            from: TT,
            to: wT,
            decoration: gT.c.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${xT.colour}33`
              }
            })
          })
        }
      }
      const yT = new bT.u,
        rT = [];
      for (const xT of NT) rT.push({
        bias: 1,
        deco: xT.decoration,
        from: xT.pos,
        to: xT.pos
      });
      for (const xT of dT) rT.push({
        bias: 0,
        deco: xT.decoration,
        from: xT.from,
        to: xT.to
      });
      rT.sort(((TT, wT) => TT.from - wT.from || TT.deco.startSide - wT.deco.startSide || TT.bias - wT.bias));
      for (const xT of rT) yT.add(xT.from, xT.to, xT.deco);
      return yT.finish()
    }
    const OT = bT.E.define({
      create: () => ({
        cursors: new Map,
        sd: gT.c.none
      }),
      update(TT, wT) {
        let NT = TT.cursors,
          dT = !1;
        if (wT.docChanged) {
          const TT = new Map;
          for (const [dT, yT] of NT) TT.set(dT, {
            ...yT,
            anchor: wT.changes.mapPos(yT.anchor, 1),
            head: wT.changes.mapPos(yT.head, 1)
          });
          NT = TT, dT = !0
        }
        for (const yT of wT.effects)
          if (yT.is(aT)) {
            if (!Number.isInteger(yT.value.anchor) || !Number.isInteger(yT.value.head)) {
              console.warn(`Code Editor: ignored player ${yT.value.playerId}'s cursor at ${yT.value.anchor}-${yT.value.head}`);
              continue
            }
            const rT = wT.state.doc.length,
              xT = {
                ...yT.value,
                anchor: Math.min(yT.value.anchor, rT),
                head: Math.min(yT.value.head, rT)
              };
            NT === TT.cursors && (NT = new Map(NT)), NT.set(xT.playerId, xT), dT = !0
          } else yT.is(pT) ? NT.has(yT.value) && (NT === TT.cursors && (NT = new Map(NT)), NT.delete(yT.value), dT = !0) : yT.is(nT) && (dT = !0);
        return dT ? {
          cursors: NT,
          sd: JT(NT, Date.now())
        } : TT
      },
      provide: TT => gT.i.sd.from(TT, (TT => TT.sd))
    });
    const CT = bT.B.define(),
      ZT = gT.c.mark({
        class: "CodeInsertFlash"
      }),
      IT = bT.E.define({
        create: () => gT.c.none,
        update(TT, wT) {
          let NT = TT.map(wT.changes);
          for (const dT of wT.effects) dT.is(CT) && (NT = dT.value ? gT.c.set(ZT.range(dT.value.from, dT.value.to)) : gT.c.none);
          return NT
        },
        provide: TT => gT.i.sd.from(TT)
      }),
      tT = bT.E.define({
        create: () => !1,
        update: (TT, wT) => TT || void 0 !== wT.annotation(bT.L.userEvent) && !wT.annotation(bT.L.remote)
      }),
      QT = [IT, tT];

    function HT(TT) {
      return TT.field(tT)
    }
    const Tw = 3e4;

    function ww(TT, wT) {
      const NT = (0, xT.useRef)(null);
      (0, xT.useEffect)((() => {
        var TT;
        (null === (TT = NT.current) || void 0 === TT ? void 0 : TT.path) !== wT && (NT.current = null)
      }), [wT]);
      const dT = TT => {
        var dT;
        const yT = NT.current;
        if (null === TT || void 0 === TT || !TT.dom.isConnected || !yT || yT.path !== wT) return;
        NT.current = null;
        const {
          gh: xT
        } = yT;
        if (xT && null !== xT.text && performance.now() - xT.at < Tw) {
          const wT = function(TT, wT) {
            if (TT === wT) return null;
            const NT = Math.min(TT.length, wT.length);
            let dT = 0;
            for (; dT < NT && TT[dT] === wT[dT];) dT++;
            let yT = 0;
            for (; yT < NT - dT && TT[TT.length - 1 - yT] === wT[wT.length - 1 - yT];) yT++;
            return {
              from: dT,
              to: TT.length - yT,
              insert: wT.slice(dT, wT.length - yT)
            }
          }(TT.state.doc.toString(), xT.text);
          null !== wT && TT.dispatch({
            changes: wT,
            userEvent: xT.placed ? "input" : void 0
          })
        }
        const {
          doc: YT
        } = TT.state, GT = YT.line(Math.min(Math.max(yT.line, 1), YT.lines)), oT = GT.from + Math.min(null !== (dT = yT.column) && void 0 !== dT ? dT : 0, GT.length);
        TT.dispatch({
          selection: {
            anchor: oT
          },
          effects: rT.e.scrollIntoView(oT, {
            y: "center"
          }),
          userEvent: null !== xT && void 0 !== xT && xT.placed ? "select" : void 0
        }), !1 !== (null === xT || void 0 === xT ? void 0 : xT.focused) && TT.focus()
      };
      return (0, kT.i)("CodeEditorGoToLine", (wT => {
        NT.current = wT, dT(TT.current)
      })), (0, kT.i)("CodeEditorKeepEdits", (() => {
        const dT = TT.current;
        if (null === dT || !dT.dom.isConnected || null === wT) return;
        const {
          doc: yT,
          selection: rT
        } = dT.state, {
          head: xT
        } = rT.main, YT = yT.lineAt(xT), GT = {
          text: (0, lT.l)(dT.state).length > 0 ? yT.toString() : null,
          at: performance.now(),
          focused: dT.hasFocus,
          placed: HT(dT.state)
        };
        NT.current = {
          path: wT,
          line: YT.number,
          column: xT - YT.from,
          gh: GT
        }
      })), TT => {
        var yT;
        const rT = NT.current;
        !1 === (null === rT || void 0 === rT || null === (yT = rT.gh) || void 0 === yT ? void 0 : yT.focused) && rT.path === wT || TT.focus(), dT(TT)
      }
    }
    var Nw = NT(5037),
      dw = NT(1414);

    function yw(TT, wT) {
      const {
        t: NT
      } = (0, dw.G)();
      (0, kT.i)("CodeEditorInsertText", (dT => {
        let {
          text: yT,
          focus: rT
        } = dT;
        const xT = TT.current,
          YT = null !== xT && void 0 !== xT && xT.dom.isConnected ? function(TT, wT) {
            if (!HT(TT)) return null;
            const {
              from: NT,
              to: dT
            } = TT.selection.main, yT = NT + wT.length;
            return {
              changes: {
                from: NT,
                to: dT,
                insert: wT
              },
              selection: {
                anchor: yT
              },
              effects: [gT.i.scrollIntoView(yT, {
                y: "center"
              }), CT.of({
                from: NT,
                to: yT
              })],
              userEvent: "input"
            }
          }(xT.state, yT) : null;
        null !== xT && null !== YT ? (xT.dispatch(YT), rT && xT.focus(), setTimeout((() => {
          xT.dom.isConnected && xT.dispatch({
            effects: CT.of(null)
          })
        }), 1500)) : (0, Nw.g)(yT).then((() => {
          wT({
            message: NT("codeEditorWorld:pickCopied", {
              coords: yT
            }),
            type: "success"
          })
        }), (TT => {
          console.error("Pick could not copy the coordinates", TT), wT({
            message: NT("codeEditorWorld:pickPlaceCursor", {
              coords: yT
            }),
            type: "warning"
          })
        }))
      }))
    }
    var rw = NT(53396);
    const xw = "#e45649",
      Yw = "#383a42",
      Gw = "#696c77",
      ow = "#986801",
      Vw = "#e5e5e6",
      hw = "#fafafa",
      mw = "#eaeaeb",
      Ww = "#526fff",
      Bw = gT.i.theme({
        "&": {
          color: Yw,
          backgroundColor: hw
        },
        ".cm-content": {
          caretColor: Ww
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: Ww
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: Yw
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
          backgroundColor: hw,
          color: Gw,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: Vw
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: mw
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: mw,
          borderBottomColor: mw
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: Vw,
            color: Yw
          }
        }
      }, {
        dark: !1
      }),
      Fw = PT.e.define([{
        tag: rw.k.keyword,
        color: "#a626a4"
      }, {
        tag: [rw.k.name, rw.k.deleted, rw.k.character, rw.k.propertyName, rw.k.macroName],
        color: xw
      }, {
        tag: [rw.k.function(rw.k.variableName), rw.k.labelName],
        color: "#4078f2"
      }, {
        tag: [rw.k.color, rw.k.constant(rw.k.name), rw.k.standard(rw.k.name)],
        color: ow
      }, {
        tag: [rw.k.definition(rw.k.name), rw.k.separator],
        color: Yw
      }, {
        tag: [rw.k.typeName, rw.k.className, rw.k.number, rw.k.changed, rw.k.annotation, rw.k.modifier, rw.k.self, rw.k.namespace],
        color: "#c18401"
      }, {
        tag: [rw.k.operator, rw.k.operatorKeyword, rw.k.url, rw.k.escape, rw.k.regexp, rw.k.link, rw.k.special(rw.k.string)],
        color: "#0184bc"
      }, {
        tag: [rw.k.meta, rw.k.comment],
        color: Gw
      }, {
        tag: rw.k.strong,
        fontWeight: "bold"
      }, {
        tag: rw.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: rw.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: rw.k.link,
        color: Gw,
        textDecoration: "underline"
      }, {
        tag: rw.k.heading,
        fontWeight: "bold",
        color: xw
      }, {
        tag: [rw.k.atom, rw.k.bool, rw.k.special(rw.k.variableName)],
        color: ow
      }, {
        tag: [rw.k.processingInstruction, rw.k.string, rw.k.inserted],
        color: "#50a14f"
      }, {
        tag: rw.k.invalid,
        color: "#000000"
      }]),
      Rw = [Bw, (0, PT.pb)(Fw)];
    var Sw = NT(40709),
      Aw = NT(53514);
    const Dw = rT.m.define(),
      Mw = rT.q.define({
        create: () => !1,
        update(TT, wT) {
          for (const NT of wT.effects) NT.is(Dw) && (TT = NT.value);
          return TT
        }
      }),
      uw = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function fw(TT, wT) {
      return [Mw, rT.t.fromClass(class {
        constructor(TT) {
          this.view = TT, this.onDown = TT => {
            const wT = TT.target instanceof Element && null !== TT.target.closest(".cm-tooltip");
            0 !== TT.button || wT || this.view.state.field(Mw) || this.view.dispatch({
              effects: Dw.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(Mw) && this.view.dispatch({
              effects: Dw.of(!1)
            })
          }, TT.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), rT.A.compute(["selection", Mw], (NT => function(TT, wT, NT) {
        const dT = TT.selection.main;
        return dT.empty || TT.field(Mw) || TT.sliceDoc(dT.from, dT.to).trim().length < 2 ? null : {
          pos: dT.from,
          above: !0,
          create: TT => {
            const dT = document.createElement("div");
            dT.className = "CodeSelectionActions", dT.setAttribute("role", "toolbar"), dT.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: yT,
                label: rT
              }
              of uw) {
              if (!NT && "explain" !== yT) continue;
              const xT = document.createElement("button");
              xT.type = "button", xT.textContent = rT, "change" !== yT && (xT.title = Aw.c, xT.dataset.asksAi = "true"), xT.addEventListener("mousedown", (TT => {
                TT.preventDefault()
              })), xT.addEventListener("click", (() => {
                const NT = TT.state.selection.main;
                if (NT.empty) return;
                const dT = {
                  action: yT,
                  path: wT,
                  fromLine: TT.state.doc.lineAt(NT.from).number,
                  toLine: TT.state.doc.lineAt(NT.to > NT.from && TT.state.doc.lineAt(NT.to).from === NT.to ? NT.to - 1 : NT.to).number,
                  text: TT.state.sliceDoc(NT.from, NT.to)
                };
                ET.h.Xh("WorldCodeAiSelection", dT), TT.dispatch({
                  selection: {
                    anchor: NT.to
                  }
                })
              })), dT.appendChild(xT)
            }
            return {
              dom: dT
            }
          }
        }
      }(NT, TT, wT)))]
    }

    function kw(TT, wT, NT) {
      const dT = NT || "\n",
        yT = TT.getSourceFile(wT);
      (null === yT || void 0 === yT ? void 0 : yT.text) !== dT && (yT && TT.deleteFile(wT), TT.createFile(wT, dT))
    }
    const Xw = new WeakMap;

    function Uw(TT, wT) {
      let NT;
      const dT = new Map;
      return yT => {
        var rT, xT, YT;
        null === (rT = NT) || void 0 === rT || rT.disconnect(), NT = new bw;
        const GT = NT.whenVisible,
          oT = TT.languageService.getCompletionsAtPosition(wT, yT.pos, {}),
          VT = TT.getSourceFile(wT);
        if (!oT) return {
          from: yT.pos,
          options: []
        };
        let hT = null !== (xT = null === (YT = oT.optionalReplacementSpan) || void 0 === YT ? void 0 : YT.start) && void 0 !== xT ? xT : yT.pos;
        if (!oT.optionalReplacementSpan) {
          const TT = yT.state.doc.sliceString(0, yT.pos);
          for (; hT > 0 && /[\w$]/.test(TT[hT - 1]);) hT--
        }
        const mT = oT.entries.filter((TT => TT.kind !== FT().ScriptElementKind.warning));
        return {
          from: hT,
          options: mT.map((NT => {
            var rT, xT, YT, oT;
            const mT = null !== (rT = null === (xT = NT.replacementSpan) || void 0 === xT ? void 0 : xT.start) && void 0 !== rT ? rT : hT,
              WT = NT.replacementSpan ? NT.replacementSpan.start + NT.replacementSpan.length : yT.pos,
              BT = null !== (YT = NT.insertText) && void 0 !== YT ? YT : NT.name;
            let RT;
            const ST = () => (RT || TT.getSourceFile(wT) !== VT || (RT = TT.languageService.getCompletionEntryDetails(wT, yT.pos, NT.name, {}, NT.source, {}, NT.data)), RT),
              AT = {
                label: NT.name,
                info: () => {
                  var TT;
                  const wT = FT().displayPartsToString(null === (TT = ST()) || void 0 === TT ? void 0 : TT.documentation);
                  return wT ? document.createTextNode(wT) : null
                },
                apply: TT => {
                  TT.dispatch({
                    changes: {
                      from: mT,
                      to: WT,
                      insert: BT
                    },
                    selection: {
                      anchor: mT + BT.length
                    }
                  })
                }
              };
            return Xw.set(AT, {
              details: ST,
              whenVisible: GT,
              knownType: dT,
              typeKey: `${NT.name}\0${null!==(oT=NT.source)&&void 0!==oT?oT:""}`
            }), AT
          }))
        }
      }
    }
    const lw = {
      position: 80,
      render(TT) {
        const wT = Xw.get(TT);
        if (!wT) return null;
        const NT = document.createElement("span");
        return NT.className = "cm-completionDetail", NT.textContent = wT.knownType.get(wT.typeKey) || "\xa0", wT.whenVisible(NT, (() => {
          const TT = wT.details();
          if (TT) {
            const dT = FT().displayPartsToString(TT.displayParts);
            wT.knownType.set(wT.typeKey, dT), NT.textContent = dT || "\xa0"
          }
        })), NT
      }
    };
    class bw {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((TT => {
          for (const dT of TT) {
            var wT, NT;
            if (dT.isIntersecting) null === (wT = this.observer) || void 0 === wT || wT.unobserve(dT.target), null === (NT = this.callbacks.get(dT.target)) || void 0 === NT || NT()
          }
        })), this.whenVisible = (TT, wT) => {
          this.observer ? (this.callbacks.set(TT, wT), this.observer.observe(TT)) : wT()
        }
      }
      disconnect() {
        var TT;
        null === (TT = this.observer) || void 0 === TT || TT.disconnect()
      }
    }
    var gw = NT(1513);
    const ew = new Set(["(", "{", "[", "<"]),
      Lw = new Set([")", "}", "]", ">"]),
      Ew = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function iw(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function NT(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dT = [];
        for (const yT of TT) {
          let TT;
          TT = "punctuation" === yT.kind ? Ew.text : "parameterName" === yT.kind ? Ew.parameterName : wT, dT.push({
            str: yT.text,
            style: {
              color: TT,
              opacity: NT ? .5 : void 0
            }
          })
        }
        return dT
      }
      const dT = [];
      if (dT.push(...NT(TT.prefixDisplayParts, Ew.text)), TT.parameters.length > 0) {
        dT.push("\n");
        for (let yT = 0; yT < TT.parameters.length; yT++) {
          const rT = TT.parameters[yT];
          dT.push("\t"), dT.push(...NT(rT.displayParts, Ew.parameter, null !== wT && yT !== wT)), dT.push("\n")
        }
      }
      return dT.push(...NT(TT.suffixDisplayParts, Ew.suffix)), TT.documentation && (dT.push("\n\n"), dT.push(...NT(TT.documentation, Ew.docs))), dT
    }
    var Kw = function(TT) {
      return TT[TT.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", TT[TT.DuplicateIdentifier = 2300] = "DuplicateIdentifier", TT
    }(Kw || {});
    const jw = new Set([Kw.DuplicateIdentifier]),
      Pw = new Set([Kw.VariableDefinedElsewhere]),
      qw = new Set([]),
      zw = "/index.js";

    function sw(TT) {
      return "/" + TT
    }

    function aw(TT) {
      return !!TT && ((0, uT.q)(TT) || (0, uT.m)(TT))
    }

    function pw(TT, wT, NT) {
      return () => {
        let dT = [...wT.languageService.getSemanticDiagnostics(NT), ...wT.languageService.getSyntacticDiagnostics(NT)];
        return dT = dT.filter((TT => !(0, XT.s)(TT.start) && !(0, XT.s)(TT.length) && !jw.has(TT.code))), TT || (dT = dT.filter((TT => !Pw.has(TT.code)))), dT.map((TT => ({
          from: TT.start,
          to: TT.start + TT.length,
          message: "string" === typeof TT.messageText ? TT.messageText : TT.messageText.messageText,
          severity: qw.has(TT.code) ? "warning" : "error"
        })))
      }
    }

    function nw(TT) {
      return wT => {
        const NT = document.createElement("div");
        NT.className = "CodeEditorTooltip";
        let dT = !1;
        return queueMicrotask((() => {
          dT || (YT.render((0, gw.jsx)(mT.d, {
            text: TT
          }), NT), wT.requestMeasure())
        })), {
          dom: NT,
          destroy() {
            dT = !0, queueMicrotask((() => {
              YT.unmountComponentAtNode(NT)
            }))
          }
        }
      }
    }

    function vw(TT, wT, NT) {
      return dT => {
        var yT;
        if (!wT) return [];
        const rT = null === (yT = dT.selection.Am[0]) || void 0 === yT ? void 0 : yT.head;
        if (void 0 === rT) return [];
        const xT = TT.languageService.getSignatureHelpItems(NT, rT, {});
        if (!xT || !xT.items.length) return [];
        const YT = xT.applicableSpan.start - xT.items[0].prefixDisplayParts.map((TT => TT.text)).join("").length,
          GT = xT.applicableSpan.start,
          oT = dT.doc.lineAt(rT),
          VT = oT.from,
          hT = Math.min(oT.to, rT);
        let mT, WT;
        return YT < VT ? (mT = VT, WT = hT) : (mT = YT, WT = GT), [{
          pos: mT,
          end: WT,
          above: !1,
          create: nw(iw(xT.items[0], xT.argumentIndex))
        }]
      }
    }

    function Jw(TT, wT) {
      return (NT, dT, yT) => {
        const rT = TT.languageService.getQuickInfoAtPosition(wT, dT);
        if (!rT) return [];
        const xT = rT.textSpan.start,
          YT = rT.textSpan.start + rT.textSpan.length;
        if (dT < xT || dT >= YT) return [];
        if (rT.kind === FT().ScriptElementKind.memberFunctionElement || rT.kind === FT().ScriptElementKind.variableElement && "declare" === rT.kindModifiers) {
          const TT = rT.displayParts.findIndex((TT => "space" === TT.kind)); - 1 !== TT && (rT.displayParts = rT.displayParts.slice(TT));
          const wT = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            NT = rT.displayParts.findIndex((TT => "punctuation" === TT.kind && "(" === TT.text)); - 1 !== NT && (wT.prefixDisplayParts = rT.displayParts.slice(0, NT + 1), rT.displayParts = rT.displayParts.slice(NT + 1));
          const dT = rT.displayParts.findLastIndex((TT => "punctuation" === TT.kind && ")" === TT.text)); - 1 !== dT && (wT.suffixDisplayParts = rT.displayParts.slice(dT), rT.displayParts = rT.displayParts.slice(0, dT));
          let yT = 0,
            GT = [];
          for (const xT of rT.displayParts)
            if (ew.has(xT.text) ? yT++ : Lw.has(xT.text) && yT--, "lineBreak" !== xT.kind) {
              if ("space" === xT.kind) {
                if (0 === GT.length) continue;
                GT.push({
                  kind: "space",
                  text: " "
                })
              } else GT.push(xT);
              0 === yT && "," === xT.text && (wT.parameters.push({
                displayParts: GT
              }), GT = [])
            } return GT.length > 0 && wT.parameters.push({
            displayParts: GT
          }), wT.documentation = rT.documentation, [{
            pos: xT,
            end: YT,
            above: !0,
            create: nw(iw(wT))
          }]
        }
        const GT = [];
        for (const TT of rT.displayParts) GT.push({
          str: TT.text,
          style: {
            color: Ew.text
          }
        });
        if (rT.documentation) {
          GT.push("\n\n");
          for (const TT of rT.documentation) GT.push({
            str: TT.text,
            style: {
              color: Ew.docs
            }
          })
        }
        return [{
          pos: xT,
          end: YT,
          above: !0,
          create: nw(GT)
        }]
      }
    }
    const Ow = {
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
      semicolons: FT().SemicolonPreference.Insert
    };
    const Cw = rT.m.define(),
      Zw = {
        lineNumbers: !0,
        tabSize: 4
      };

    function Iw(TT) {
      let {
        isLobbyCode: wT,
        code: NT,
        onChange: YT,
        canEditCode: mT,
        setTemporaryMessage: BT,
        onEscape: XT,
        showTooltips: vT,
        lightMode: JT,
        collabState: CT,
        onRemoteDocChange: ZT,
        files: IT,
        activePath: tT,
        pluginName: HT,
        pluginFile: Tw,
        pluginSource: Nw,
        setActiveDocReplacer: dw,
        showAiHints: rw,
        canAiChangeCode: xw = mT
      } = TT;
      const [Yw, Gw] = (0, xT.useState)(null), ow = null === CT || void 0 === CT ? void 0 : CT.version, Vw = null === CT || void 0 === CT ? void 0 : CT.clientID, hw = (0, xT.useRef)({
        isLobbyCode: wT,
        files: IT,
        code: NT,
        activePath: tT
      }), mw = (0, xT.useRef)(ZT);
      mw.current = ZT;
      const Ww = (0, xT.useRef)(null),
        Bw = (0, xT.useRef)(CT);
      Bw.current = CT;
      const Fw = (0, xT.useRef)(null),
        Aw = (0, xT.useRef)(null),
        Dw = (0, xT.useRef)(null),
        Mw = (0, xT.useRef)(XT);
      Mw.current = XT;
      const uw = (0, xT.useRef)(NT);
      uw.current = NT;
      const Xw = (0, xT.useRef)(Nw);
      Xw.current = Nw;
      const bw = function(TT, wT, NT, dT) {
        return NT ? `/plugin-preview/${NT}/${null!==dT&&void 0!==dT?dT:"index.ts"}` : TT ? sw(null !== wT && void 0 !== wT ? wT : MT.f) : zw
      }(wT, tT, HT, Tw);
      (0, xT.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: TT,
            files: wT,
            code: NT,
            activePath: dT
          } = hw.current, yT = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: FT().ModuleKind.ESNext,
            moduleResolution: FT().ModuleResolutionKind.Bundler,
            target: FT().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(DT.g).map((TT => [TT.specifier, [TT.typesVfsPath]])))
            }
          }, rT = new Map, xT = [];
          if (TT) {
            const TT = null !== wT && void 0 !== wT ? wT : {
              [MT.f]: NT || "\n"
            };
            for (const [wT, NT] of Object.entries(TT)) {
              const TT = sw(wT);
              rT.set(TT, NT || "\n"), xT.push(TT)
            }
            const yT = sw(null !== dT && void 0 !== dT ? dT : MT.f);
            rT.has(yT) ? rT.set(yT, NT || "\n") : (rT.set(yT, NT || "\n"), xT.push(yT)), rT.set("/node_modules/@bloxd/index.d.ts", VT.default), xT.push("/node_modules/@bloxd/index.d.ts");
            for (const wT of Object.values(DT.g)) {
              rT.set(wT.typesVfsPath, wT.types), xT.push(wT.typesVfsPath);
              for (const [TT, NT] of Object.entries(wT.files)) {
                const dT = `/plugin-preview/${wT.name}/${TT}`;
                rT.set(dT, NT || "\n"), xT.push(dT)
              }
            }
          } else rT.set(zw, NT || "\n"), xT.push(zw);
          rT.set("/globals.d.ts", TT ? oT.b : GT.b), rT.set("/lib.d.ts", hT.e), xT.push("/globals.d.ts", "/lib.d.ts");
          const YT = WT.b(rT),
            mT = WT.d(YT, xT, FT(), yT);
          Gw({
            Oh: mT,
            fsMap: rT
          })
        }()
      }), []), (0, xT.useEffect)((() => {
        var TT, dT;
        if (!Yw || !wT) return;
        const {
          Oh: yT,
          fsMap: rT
        } = Yw;
        if (function(TT, wT, NT) {
            const dT = new Set;
            for (const [yT, rT] of Object.entries(NT)) {
              const NT = sw(yT);
              dT.add(NT);
              const xT = rT || "\n";
              wT.get(NT) !== xT && (wT.set(NT, xT), kw(TT, NT, xT))
            }
            for (const yT of [...wT.keys()]) "/globals.d.ts" === yT || "/lib.d.ts" === yT || yT.startsWith("/node_modules/") || yT.startsWith("/plugin-preview/") || dT.has(yT) || (wT.delete(yT), TT.getSourceFile(yT) && TT.deleteFile(yT))
          }(yT, rT, null !== IT && void 0 !== IT ? IT : {
            [MT.f]: NT || "\n"
          }), HT) return void kw(yT, bw, Nw || "\n");
        const xT = null !== (TT = null === (dT = Ww.current) || void 0 === dT ? void 0 : dT.state.doc.toString()) && void 0 !== TT ? TT : NT;
        kw(yT, bw, xT || "\n")
      }), [IT, tT, Yw, HT, Nw, bw, NT, wT]), (0, xT.useEffect)((() => {
        if (!Yw) return;
        const {
          Oh: TT
        } = Yw;
        kw(TT, bw, (HT ? Nw : NT) || "\n")
      }), [NT, HT, Nw, bw, Yw]), (0, xT.useEffect)((() => () => {
        Aw.current && (Aw.current(), Aw.current = null)
      }), []), (0, xT.useEffect)((() => (dw(((TT, wT) => {
        if (HT) return !1;
        const NT = Ww.current,
          dT = Bw.current,
          yT = dT ? (0, uT.v)(dT.docKey) : null;
        if (!NT || !dT || Fw.current !== dT.clientID || TT !== yT) return !1;
        const rT = NT.state.doc.toString();
        return rT !== wT && NT.dispatch({
          changes: {
            from: 0,
            to: rT.length,
            insert: wT
          }
        }), !0
      })), () => {
        Ww.current = null, Fw.current = null, dw(null)
      })), [dw, HT]);
      const ew = wT ? HT ? null : null !== tT && void 0 !== tT ? tT : MT.f : Sw.c,
        Lw = ww(Ww, ew);
      yw(Ww, BT), (0, kT.i)("FormatCode", (() => {
        if (!Yw || !Ww.current || HT) return;
        const {
          Oh: TT,
          fsMap: NT
        } = Yw, dT = TT.getSourceFile(bw).getFullText();
        let yT = 0;
        if (wT && IT)
          for (const [wT, YT] of Object.entries(IT)) wT !== (null !== tT && void 0 !== tT ? tT : MT.f) && (yT += YT.length);
        const rT = function(TT, wT, NT, dT, yT) {
          const rT = TT.languageService.getFormattingEditsForDocument(dT, Ow);
          if (!rT.length) return UT.c.error("Code is already formatted.");
          rT.sort(((TT, wT) => wT.span.start - TT.span.start));
          let xT = TT.getSourceFile(dT).getFullText();
          for (const YT of rT) xT = xT.slice(0, YT.span.start) + YT.wh + xT.slice(YT.span.start + YT.span.length);
          return xT !== (NT ? (0, fT.n)(xT, yT) : (0, fT.l)(xT)) ? UT.c.error("Formatting the code will go beyond the character limit.") : UT.c.value(xT)
        }(TT, 0, wT, bw, yT);
        if (rT.isError()) return void BT({
          message: rT.asError().message,
          type: "warning"
        });
        const xT = rT.getValue();
        xT && (Ww.current.dispatch({
          changes: {
            from: 0,
            to: dT.length,
            insert: xT
          },
          selection: {
            anchor: xT.length
          }
        }), kw(TT, bw, xT), YT(xT))
      }));
      const Ew = (0, xT.useMemo)((() => {
        if (!Yw) return [];
        const {
          Oh: TT,
          fsMap: NT
        } = Yw;
        ! function(TT, wT, NT, dT) {
          if (TT.getSourceFile(NT)) return;
          const yT = dT || "\n";
          wT.set(NT, yT), TT.createFile(NT, yT)
        }(TT, NT, bw, (HT ? Xw.current : uw.current) || "\n");
        const xT = wT && aw(HT ? null !== Tw && void 0 !== Tw ? Tw : "index.ts" : tT),
          YT = [(0, yT.b)({
            jsx: !1,
            typescript: xT
          }), rT.i.highest(rT.e.domEventHandlers({
            keydown: TT => (TT.stopPropagation(), !1)
          })), rT.i.lowest(rT.e.domEventHandlers({
            keydown: TT => "Escape" === TT.key && (Mw.current(), !0)
          })), (0, dT.c)({
            override: [Uw(TT, bw)],
            addToOptions: [lw]
          }), gT.m.fromClass(class {
            constructor(TT) {
              this.view = TT, this.timeout = null, this.scheduleParse()
            }
            update(TT) {
              (TT.docChanged || TT.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const TT = this.view.viewport.to;
                (0, PT.tb)(this.view.state, TT) || (0, PT.T)(this.view, TT, qT) || this.scheduleParse()
              }), zT))
            }
          }), ...QT, rT.e.lineWrapping, rT.q.define({
            create: vw(TT, vT, bw),
            update(wT, NT) {
              const dT = NT.effects.some((TT => TT.is(Cw)));
              return NT.docChanged || NT.selection || dT ? (kw(TT, bw, NT.state.doc.toString()), vw(TT, vT, bw)(NT.state)) : wT
            },
            provide: TT => rT.A.computeN([TT], (wT => wT.field(TT)))
          }), (0, rT.x)(Jw(TT, bw)), (0, ST.e)(pw(wT, TT, bw)), rT.t.fromClass(class {
            constructor(TT) {
              this.view = TT, this.searchPanel = null
            }
            update(TT) {
              const wT = TT.view.dom.querySelector(".cm-search");
              if (wT !== this.searchPanel) {
                if (this.searchPanel = wT, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (TT => {
                  "Escape" === TT.key && (0, RT.e)(this.view), TT.stopPropagation()
                }))
              }
            }
          })];
        rw && !HT && YT.push(fw(wT ? null !== tT && void 0 !== tT ? tT : MT.f : Sw.c, xw));
        const GT = Bw.current;
        if (GT && !HT) {
          YT.push(... function(TT, wT, NT, dT, yT) {
            let rT = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const xT = (0, uT.v)(NT),
              YT = gT.m.fromClass(class {
                constructor(TT) {
                  this.view = TT, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = ET.h.subscribe("codeCollab", (TT => {
                    TT.docKey === xT && TT.type === uT.f.Updates && (TT.updates ? this.applyUpdates(TT.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(TT) {
                  const wT = JSON.parse(TT).map((TT => ({
                    clientID: TT.clientID,
                    changes: bT.ChangeSet.fromJSON(TT.changes)
                  })));
                  wT.length > 0 && (this.view.dispatch((0, lT.j)(this.view.state, wT)), yT && yT(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(TT) {
                  rT && (TT.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const TT = (0, lT.l)(this.view.state);
                  if (this.pushing || !TT.length) return;
                  const wT = Date.now() - this.lastPushTime;
                  if (wT < jT) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), jT - wT)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), cT);
                  const NT = (0, lT.f)(this.view.state),
                    yT = TT.map((TT => ({
                      clientID: TT.clientID,
                      changes: TT.changes.toJSON()
                    }))),
                    rT = JSON.stringify(yT);
                  rT.length <= uT.h ? eT.gameBridge.send("sendCodeCollab", {
                    CT: uT.e.Push,
                    ZT: xT,
                    IT: NT,
                    HT: rT
                  }) : (0, iT.postJsonWithMetricsCookiesAndJsonResponse)(`${dT.gsUrl}/code/collab-push`, LT.k["collab-push"].toBuffer({
                    gameNameWithVariation: dT.gameNameWithVariation,
                    lobbyName: dT.lobbyName,
                    docKey: xT,
                    version: NT,
                    updates: rT
                  }), {
                    retries: 0
                  }).catch((TT => {
                    console.error("[CodeCollab] HTTP push failed", TT)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const TT = (0, lT.f)(this.view.state);
                  (0, iT.postJsonWithMetricsCookiesAndJsonResponse)(`${dT.gsUrl}/code/collab-pull`, LT.k["collab-pull"].toBuffer({
                    gameNameWithVariation: dT.gameNameWithVariation,
                    lobbyName: dT.lobbyName,
                    docKey: xT,
                    fromVersion: TT
                  }), {
                    retries: 1
                  }).then((TT => {
                    this.destroyed || (TT.fullDoc ? ET.h.Xh("codeCollabRejoin", {
                      docKey: xT,
                      doc: TT.fullDoc,
                      version: TT.version
                    }) : this.applyUpdates(TT.updates))
                  })).catch((TT => {
                    console.error("[CodeCollab] Pull failed", TT)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const TT = Date.now();
                  if (TT - this.lastCursorSent < KT) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), KT)));
                  this.lastCursorSent = TT;
                  const wT = this.view.state.selection.main;
                  eT.gameBridge.send("sendCodeCollab", {
                    CT: uT.e.Cursor,
                    ZT: xT,
                    dw: wT.anchor,
                    yw: wT.head
                  })
                }
                destroy() {
                  this.destroyed = !0, ET.h.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, lT.d)({
              startVersion: TT,
              clientID: wT
            }), YT]
          }(ow, Vw, GT.docKey, GT.httpConfig, (TT => {
            var wT;
            null === (wT = mw.current) || void 0 === wT || wT.call(mw, TT)
          }), mT));
          const TT = function(TT, wT) {
            const NT = (0, uT.v)(TT);
            return {
              extensions: [OT],
              connect(TT) {
                if (wT) {
                  const NT = wT.map((TT => aT.of({
                    playerId: TT.playerId,
                    playerName: TT.playerName,
                    colour: TT.colour,
                    anchor: TT.anchor,
                    head: TT.head,
                    lastMoved: Date.now()
                  })));
                  NT.length > 0 && TT.dispatch({
                    effects: NT
                  })
                }
                const dT = ET.h.subscribe("codeCollab", (wT => {
                    if (wT.docKey === NT)
                      if (wT.type === uT.f.RemoteCursor) TT.dispatch({
                        effects: aT.of({
                          playerId: wT.playerId,
                          playerName: wT.playerName,
                          colour: wT.colour,
                          anchor: wT.anchor,
                          head: wT.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (wT.type === uT.f.Presence) {
                      const NT = JSON.parse(wT.peers),
                        dT = new Set(NT.map((TT => TT.playerId))),
                        yT = TT.state.field(OT),
                        rT = [];
                      for (const [TT] of yT.cursors) dT.has(TT) || rT.push(pT.of(TT));
                      rT.length > 0 && TT.dispatch({
                        effects: rT
                      })
                    }
                  })),
                  yT = setInterval((() => {
                    TT.dom.isConnected ? TT.dispatch({
                      effects: nT.of(Date.now())
                    }) : clearInterval(yT)
                  }), sT);
                return () => {
                  ET.h.unsubscribe(dT), clearInterval(yT)
                }
              }
            }
          }(GT.docKey, GT.existingCursors);
          YT.push(...TT.extensions), Dw.current = TT.connect
        } else Dw.current = null;
        return YT
      }), [wT, Yw, vT, ow, Vw, bw, tT, HT, Tw, mT, rw, xw]);
      if (!Yw || !CT && !HT) return (0, gw.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, gw.jsx)(AT.b, {})
      });
      const iw = HT ? `plugin-${HT}-${null!==Tw&&void 0!==Tw?Tw:"index.ts"}` : CT ? `collab-${CT.clientID}` : `local-${wT}`;
      return (0, gw.jsx)(rT.v, {
        value: HT ? null !== Nw && void 0 !== Nw ? Nw : "" : NT,
        onChange: YT,
        extensions: Ew,
        className: "CodeEditorContent",
        theme: JT ? Rw : "dark",
        editable: mT && !HT,
        basicSetup: Zw,
        onCreateEditor: TT => {
          var wT;
          Ww.current = TT, Fw.current = null !== (wT = null === CT || void 0 === CT ? void 0 : CT.clientID) && void 0 !== wT ? wT : null, Lw(TT), Aw.current && Aw.current(), Dw.current && (Aw.current = Dw.current(TT))
        }
      }, iw)
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);