export const id = 629;
export const ids = [629];
export const modules = {
  55102: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => AX
    });
    var tV = PV(55108),
      pV = PV(55157),
      fV = PV(55159),
      IV = PV(70),
      SV = PV(87),
      gV = PV(55175),
      jV = PV(55180),
      ZV = PV(6187),
      cV = PV(55186),
      bV = PV(2271),
      kV = PV(55195),
      LV = PV(55213),
      TV = PV.n(LV),
      wV = PV(55162),
      nV = PV(55169),
      eV = PV(1593),
      sV = PV(39714),
      YV = PV(1400),
      UV = PV(3723),
      CV = PV(38882),
      lV = PV(1728),
      EV = PV(674),
      OV = PV(1403),
      FV = PV(55251),
      KV = PV(55116),
      rV = PV(55119),
      WV = PV(2298),
      dV = PV(2824),
      aV = PV(32),
      iV = PV(1272);
    const zV = 1e4,
      uV = 250,
      vV = 250;
    var DV = PV(55137);
    const BV = 50,
      QV = 100;
    const oV = 2e3,
      hV = KV.I.define(),
      qV = KV.I.define(),
      GV = KV.I.define();
    class JV extends rV.n {
      constructor(VV, XV, PV) {
        super(), this.colour = VV, this.playerName = XV, this.showName = PV
      }
      toDOM() {
        const VV = document.createElement("span");
        VV.className = "cm-remote-cursor-wrapper", VV.style.borderLeftColor = this.colour;
        const XV = document.createElement("span");
        if (XV.className = "cm-remote-cursor", XV.style.borderLeftColor = this.colour, VV.appendChild(XV), this.showName) {
          const XV = document.createElement("span");
          XV.className = "cm-remote-cursor-name", XV.style.backgroundColor = this.colour, XV.textContent = this.playerName, VV.appendChild(XV)
        }
        return VV
      }
      eq(VV) {
        return this.colour === VV.colour && this.playerName === VV.playerName && this.showName === VV.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function NV(VV, XV) {
      const PV = [],
        tV = [];
      for (const [, IV] of VV) {
        const VV = XV - IV.lastMoved < oV;
        if (PV.push({
            pos: IV.head,
            decoration: rV.b.widget({
              widget: new JV(IV.colour, IV.playerName, VV),
              side: 1
            })
          }), IV.anchor !== IV.head) {
          const VV = Math.min(IV.anchor, IV.head),
            XV = Math.max(IV.anchor, IV.head);
          tV.push({
            from: VV,
            to: XV,
            decoration: rV.b.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${IV.colour}33`
              }
            })
          })
        }
      }
      const pV = new KV.z,
        fV = [];
      for (const IV of PV) fV.push({
        bias: 1,
        deco: IV.decoration,
        from: IV.pos,
        to: IV.pos
      });
      for (const IV of tV) fV.push({
        bias: 0,
        deco: IV.decoration,
        from: IV.from,
        to: IV.to
      });
      fV.sort(((VV, XV) => VV.from - XV.from || VV.deco.startSide - XV.deco.startSide || VV.bias - XV.bias));
      for (const IV of fV) pV.add(IV.from, IV.to, IV.deco);
      return pV.finish()
    }
    const RV = KV.M.define({
      create: () => ({
        cursors: new Map,
        UX: rV.b.none
      }),
      update(VV, XV) {
        let PV = VV.cursors,
          tV = !1;
        if (XV.docChanged) {
          const VV = new Map;
          for (const [tV, pV] of PV) VV.set(tV, {
            ...pV,
            anchor: XV.changes.mapPos(pV.anchor, 1),
            head: XV.changes.mapPos(pV.head, 1)
          });
          PV = VV, tV = !0
        }
        for (const pV of XV.effects)
          if (pV.is(hV)) {
            if (!Number.isInteger(pV.value.anchor) || !Number.isInteger(pV.value.head)) {
              console.warn(`Code Editor: ignored player ${pV.value.playerId}'s cursor at ${pV.value.anchor}-${pV.value.head}`);
              continue
            }
            const fV = XV.state.doc.length,
              IV = {
                ...pV.value,
                anchor: Math.min(pV.value.anchor, fV),
                head: Math.min(pV.value.head, fV)
              };
            PV === VV.cursors && (PV = new Map(PV)), PV.set(IV.playerId, IV), tV = !0
          } else pV.is(qV) ? PV.has(pV.value) && (PV === VV.cursors && (PV = new Map(PV)), PV.delete(pV.value), tV = !0) : pV.is(GV) && (tV = !0);
        return tV ? {
          cursors: PV,
          UX: NV(PV, Date.now())
        } : VV
      },
      provide: VV => rV.h.UX.from(VV, (VV => VV.UX))
    });
    const MV = KV.I.define(),
      AV = rV.b.mark({
        class: "CodeInsertFlash"
      }),
      yV = KV.M.define({
        create: () => rV.b.none,
        update(VV, XV) {
          let PV = VV.map(XV.changes);
          for (const tV of XV.effects) tV.is(MV) && (PV = tV.value ? rV.b.set(AV.range(tV.value.from, tV.value.to)) : rV.b.none);
          return PV
        },
        provide: VV => rV.h.UX.from(VV)
      }),
      xV = KV.M.define({
        create: () => !1,
        update: (VV, XV) => VV || void 0 !== XV.annotation(KV.R.userEvent) && !XV.annotation(KV.R.remote)
      }),
      HV = [yV, xV];

    function mV(VV) {
      return VV.field(xV)
    }
    const VX = 3e4;

    function XX(VV, XV) {
      const PV = (0, IV.useRef)(null);
      (0, IV.useEffect)((() => {
        var VV;
        (null === (VV = PV.current) || void 0 === VV ? void 0 : VV.path) !== XV && (PV.current = null)
      }), [XV]);
      const tV = VV => {
        var tV;
        const pV = PV.current;
        if (null === VV || void 0 === VV || !VV.dom.isConnected || !pV || pV.path !== XV) return;
        PV.current = null;
        const {
          Pc: IV
        } = pV;
        if (IV && null !== IV.text && performance.now() - IV.at < VX) {
          const XV = function(VV, XV) {
            if (VV === XV) return null;
            const PV = Math.min(VV.length, XV.length);
            let tV = 0;
            for (; tV < PV && VV[tV] === XV[tV];) tV++;
            let pV = 0;
            for (; pV < PV - tV && VV[VV.length - 1 - pV] === XV[XV.length - 1 - pV];) pV++;
            return {
              from: tV,
              to: VV.length - pV,
              insert: XV.slice(tV, XV.length - pV)
            }
          }(VV.state.doc.toString(), IV.text);
          null !== XV && VV.dispatch({
            changes: XV,
            userEvent: IV.placed ? "input" : void 0
          })
        }
        const {
          doc: SV
        } = VV.state, gV = SV.line(Math.min(Math.max(pV.line, 1), SV.lines)), jV = gV.from + Math.min(null !== (tV = pV.column) && void 0 !== tV ? tV : 0, gV.length);
        VV.dispatch({
          selection: {
            anchor: jV
          },
          effects: fV.e.scrollIntoView(jV, {
            y: "center"
          }),
          userEvent: null !== IV && void 0 !== IV && IV.placed ? "select" : void 0
        }), !1 !== (null === IV || void 0 === IV ? void 0 : IV.focused) && VV.focus()
      };
      return (0, lV.f)("CodeEditorGoToLine", (XV => {
        PV.current = XV, tV(VV.current)
      })), (0, lV.f)("CodeEditorKeepEdits", (() => {
        const tV = VV.current;
        if (null === tV || !tV.dom.isConnected || null === XV) return;
        const {
          doc: pV,
          selection: fV
        } = tV.state, {
          head: IV
        } = fV.main, SV = pV.lineAt(IV), gV = {
          text: (0, FV.g)(tV.state).length > 0 ? pV.toString() : null,
          at: performance.now(),
          focused: tV.hasFocus,
          placed: mV(tV.state)
        };
        PV.current = {
          path: XV,
          line: SV.number,
          column: IV - SV.from,
          Pc: gV
        }
      })), VV => {
        var pV;
        const fV = PV.current;
        !1 === (null === fV || void 0 === fV || null === (pV = fV.Pc) || void 0 === pV ? void 0 : pV.focused) && fV.path === XV || VV.focus(), tV(VV)
      }
    }
    var PX = PV(5601),
      tX = PV(1338);

    function pX(VV, XV) {
      const {
        t: PV
      } = (0, tX.F)();
      (0, lV.f)("CodeEditorInsertText", (tV => {
        let {
          text: pV,
          focus: fV
        } = tV;
        const IV = VV.current,
          SV = null !== IV && void 0 !== IV && IV.dom.isConnected ? function(VV, XV) {
            if (!mV(VV)) return null;
            const {
              from: PV,
              to: tV
            } = VV.selection.main, pV = PV + XV.length;
            return {
              changes: {
                from: PV,
                to: tV,
                insert: XV
              },
              selection: {
                anchor: pV
              },
              effects: [rV.h.scrollIntoView(pV, {
                y: "center"
              }), MV.of({
                from: PV,
                to: pV
              })],
              userEvent: "input"
            }
          }(IV.state, pV) : null;
        null !== IV && null !== SV ? (IV.dispatch(SV), fV && IV.focus(), setTimeout((() => {
          IV.dom.isConnected && IV.dispatch({
            effects: MV.of(null)
          })
        }), 1500)) : (0, PX.e)(pV).then((() => {
          XV({
            message: PV("codeEditorWorld:pickCopied", {
              coords: pV
            }),
            type: "success"
          })
        }), (VV => {
          console.error("Pick could not copy the coordinates", VV), XV({
            message: PV("codeEditorWorld:pickPlaceCursor", {
              coords: pV
            }),
            type: "warning"
          })
        }))
      }))
    }
    var fX = PV(55150);
    const IX = "#e45649",
      SX = "#383a42",
      gX = "#696c77",
      jX = "#986801",
      ZX = "#e5e5e6",
      cX = "#fafafa",
      bX = "#eaeaeb",
      kX = "#526fff",
      LX = rV.h.theme({
        "&": {
          color: SX,
          backgroundColor: cX
        },
        ".cm-content": {
          caretColor: kX
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: kX
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: SX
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
          backgroundColor: cX,
          color: gX,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: ZX
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: bX
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: bX,
          borderBottomColor: bX
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: ZX,
            color: SX
          }
        }
      }, {
        dark: !1
      }),
      TX = DV.e.define([{
        tag: fX.m.keyword,
        color: "#a626a4"
      }, {
        tag: [fX.m.name, fX.m.deleted, fX.m.character, fX.m.propertyName, fX.m.macroName],
        color: IX
      }, {
        tag: [fX.m.function(fX.m.variableName), fX.m.labelName],
        color: "#4078f2"
      }, {
        tag: [fX.m.color, fX.m.constant(fX.m.name), fX.m.standard(fX.m.name)],
        color: jX
      }, {
        tag: [fX.m.definition(fX.m.name), fX.m.separator],
        color: SX
      }, {
        tag: [fX.m.typeName, fX.m.className, fX.m.number, fX.m.changed, fX.m.annotation, fX.m.modifier, fX.m.self, fX.m.namespace],
        color: "#c18401"
      }, {
        tag: [fX.m.operator, fX.m.operatorKeyword, fX.m.url, fX.m.escape, fX.m.regexp, fX.m.link, fX.m.special(fX.m.string)],
        color: "#0184bc"
      }, {
        tag: [fX.m.meta, fX.m.comment],
        color: gX
      }, {
        tag: fX.m.strong,
        fontWeight: "bold"
      }, {
        tag: fX.m.emphasis,
        fontStyle: "italic"
      }, {
        tag: fX.m.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: fX.m.link,
        color: gX,
        textDecoration: "underline"
      }, {
        tag: fX.m.heading,
        fontWeight: "bold",
        color: IX
      }, {
        tag: [fX.m.atom, fX.m.bool, fX.m.special(fX.m.variableName)],
        color: jX
      }, {
        tag: [fX.m.processingInstruction, fX.m.string, fX.m.inserted],
        color: "#50a14f"
      }, {
        tag: fX.m.invalid,
        color: "#000000"
      }]),
      wX = [LX, (0, DV.nb)(TX)];
    var nX = PV(39808),
      eX = PV(55255);
    const sX = fV.i.define(),
      YX = fV.l.define({
        create: () => !1,
        update(VV, XV) {
          for (const PV of XV.effects) PV.is(sX) && (VV = PV.value);
          return VV
        }
      }),
      UX = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function CX(VV, XV) {
      return [YX, fV.p.fromClass(class {
        constructor(VV) {
          this.view = VV, this.onDown = VV => {
            const XV = VV.target instanceof Element && null !== VV.target.closest(".cm-tooltip");
            0 !== VV.button || XV || this.view.state.field(YX) || this.view.dispatch({
              effects: sX.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(YX) && this.view.dispatch({
              effects: sX.of(!1)
            })
          }, VV.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), fV.w.compute(["selection", YX], (PV => function(VV, XV, PV) {
        const tV = VV.selection.main;
        return tV.empty || VV.field(YX) || VV.sliceDoc(tV.from, tV.to).trim().length < 2 ? null : {
          pos: tV.from,
          above: !0,
          create: VV => {
            const tV = document.createElement("div");
            tV.className = "CodeSelectionActions", tV.setAttribute("role", "toolbar"), tV.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: pV,
                label: fV
              }
              of UX) {
              if (!PV && "explain" !== pV) continue;
              const IV = document.createElement("button");
              IV.type = "button", IV.textContent = fV, "change" !== pV && (IV.title = eX.c, IV.dataset.asksAi = "true"), IV.addEventListener("mousedown", (VV => {
                VV.preventDefault()
              })), IV.addEventListener("click", (() => {
                const PV = VV.state.selection.main;
                if (PV.empty) return;
                const tV = {
                  action: pV,
                  path: XV,
                  fromLine: VV.state.doc.lineAt(PV.from).number,
                  toLine: VV.state.doc.lineAt(PV.to > PV.from && VV.state.doc.lineAt(PV.to).from === PV.to ? PV.to - 1 : PV.to).number,
                  text: VV.state.sliceDoc(PV.from, PV.to)
                };
                aV.j.mZ("WorldCodeAiSelection", tV), VV.dispatch({
                  selection: {
                    anchor: PV.to
                  }
                })
              })), tV.appendChild(IV)
            }
            return {
              dom: tV
            }
          }
        }
      }(PV, VV, XV)))]
    }

    function lX(VV, XV, PV) {
      const tV = PV || "\n",
        pV = VV.getSourceFile(XV);
      (null === pV || void 0 === pV ? void 0 : pV.text) !== tV && (pV && VV.deleteFile(XV), VV.createFile(XV, tV))
    }
    const EX = new WeakMap;

    function OX(VV, XV) {
      let PV;
      const tV = new Map;
      return pV => {
        var fV, IV, SV;
        null === (fV = PV) || void 0 === fV || fV.disconnect(), PV = new KX;
        const gV = PV.whenVisible,
          jV = VV.languageService.getCompletionsAtPosition(XV, pV.pos, {}),
          ZV = VV.getSourceFile(XV);
        if (!jV) return {
          from: pV.pos,
          options: []
        };
        let cV = null !== (IV = null === (SV = jV.optionalReplacementSpan) || void 0 === SV ? void 0 : SV.start) && void 0 !== IV ? IV : pV.pos;
        if (!jV.optionalReplacementSpan) {
          const VV = pV.state.doc.sliceString(0, pV.pos);
          for (; cV > 0 && /[\w$]/.test(VV[cV - 1]);) cV--
        }
        const bV = jV.entries.filter((VV => VV.kind !== TV().ScriptElementKind.warning));
        return {
          from: cV,
          options: bV.map((PV => {
            var fV, IV, SV, jV;
            const bV = null !== (fV = null === (IV = PV.replacementSpan) || void 0 === IV ? void 0 : IV.start) && void 0 !== fV ? fV : cV,
              kV = PV.replacementSpan ? PV.replacementSpan.start + PV.replacementSpan.length : pV.pos,
              LV = null !== (SV = PV.insertText) && void 0 !== SV ? SV : PV.name;
            let wV;
            const nV = () => (wV || VV.getSourceFile(XV) !== ZV || (wV = VV.languageService.getCompletionEntryDetails(XV, pV.pos, PV.name, {}, PV.source, {}, PV.data)), wV),
              eV = {
                label: PV.name,
                info: () => {
                  var VV;
                  const XV = TV().displayPartsToString(null === (VV = nV()) || void 0 === VV ? void 0 : VV.documentation);
                  return XV ? document.createTextNode(XV) : null
                },
                apply: VV => {
                  VV.dispatch({
                    changes: {
                      from: bV,
                      to: kV,
                      insert: LV
                    },
                    selection: {
                      anchor: bV + LV.length
                    }
                  })
                }
              };
            return EX.set(eV, {
              details: nV,
              whenVisible: gV,
              knownType: tV,
              typeKey: `${PV.name}\0${null!==(jV=PV.source)&&void 0!==jV?jV:""}`
            }), eV
          }))
        }
      }
    }
    const FX = {
      position: 80,
      render(VV) {
        const XV = EX.get(VV);
        if (!XV) return null;
        const PV = document.createElement("span");
        return PV.className = "cm-completionDetail", PV.textContent = XV.knownType.get(XV.typeKey) || "\xa0", XV.whenVisible(PV, (() => {
          const VV = XV.details();
          if (VV) {
            const tV = TV().displayPartsToString(VV.displayParts);
            XV.knownType.set(XV.typeKey, tV), PV.textContent = tV || "\xa0"
          }
        })), PV
      }
    };
    class KX {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((VV => {
          for (const tV of VV) {
            var XV, PV;
            if (tV.isIntersecting) null === (XV = this.observer) || void 0 === XV || XV.unobserve(tV.target), null === (PV = this.callbacks.get(tV.target)) || void 0 === PV || PV()
          }
        })), this.whenVisible = (VV, XV) => {
          this.observer ? (this.callbacks.set(VV, XV), this.observer.observe(VV)) : XV()
        }
      }
      disconnect() {
        var VV;
        null === (VV = this.observer) || void 0 === VV || VV.disconnect()
      }
    }
    var rX = PV(1452);
    const WX = new Set(["(", "{", "[", "<"]),
      dX = new Set([")", "}", "]", ">"]),
      aX = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function iX(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function PV(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tV = [];
        for (const pV of VV) {
          let VV;
          VV = "punctuation" === pV.kind ? aX.text : "parameterName" === pV.kind ? aX.parameterName : XV, tV.push({
            str: pV.text,
            style: {
              color: VV,
              opacity: PV ? .5 : void 0
            }
          })
        }
        return tV
      }
      const tV = [];
      if (tV.push(...PV(VV.prefixDisplayParts, aX.text)), VV.parameters.length > 0) {
        tV.push("\n");
        for (let pV = 0; pV < VV.parameters.length; pV++) {
          const fV = VV.parameters[pV];
          tV.push("\t"), tV.push(...PV(fV.displayParts, aX.parameter, null !== XV && pV !== XV)), tV.push("\n")
        }
      }
      return tV.push(...PV(VV.suffixDisplayParts, aX.suffix)), VV.documentation && (tV.push("\n\n"), tV.push(...PV(VV.documentation, aX.docs))), tV
    }
    var zX = function(VV) {
      return VV[VV.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", VV[VV.DuplicateIdentifier = 2300] = "DuplicateIdentifier", VV
    }(zX || {});
    const uX = new Set([zX.DuplicateIdentifier]),
      vX = new Set([zX.VariableDefinedElsewhere]),
      DX = new Set([]),
      BX = "/index.js";

    function QX(VV) {
      return "/" + VV
    }

    function oX(VV) {
      return !!VV && ((0, UV.q)(VV) || (0, UV.o)(VV))
    }

    function hX(VV, XV, PV) {
      return () => {
        let tV = [...XV.languageService.getSemanticDiagnostics(PV), ...XV.languageService.getSyntacticDiagnostics(PV)];
        return tV = tV.filter((VV => !(0, EV.K)(VV.start) && !(0, EV.K)(VV.length) && !uX.has(VV.code))), VV || (tV = tV.filter((VV => !vX.has(VV.code)))), tV.map((VV => ({
          from: VV.start,
          to: VV.start + VV.length,
          message: "string" === typeof VV.messageText ? VV.messageText : VV.messageText.messageText,
          severity: DX.has(VV.code) ? "warning" : "error"
        })))
      }
    }

    function qX(VV) {
      return XV => {
        const PV = document.createElement("div");
        PV.className = "CodeEditorTooltip";
        let tV = !1;
        return queueMicrotask((() => {
          tV || (SV.render((0, rX.jsx)(bV.b, {
            text: VV
          }), PV), XV.requestMeasure())
        })), {
          dom: PV,
          destroy() {
            tV = !0, queueMicrotask((() => {
              SV.unmountComponentAtNode(PV)
            }))
          }
        }
      }
    }

    function GX(VV, XV, PV) {
      return tV => {
        var pV;
        if (!XV) return [];
        const fV = null === (pV = tV.selection.Lw[0]) || void 0 === pV ? void 0 : pV.head;
        if (void 0 === fV) return [];
        const IV = VV.languageService.getSignatureHelpItems(PV, fV, {});
        if (!IV || !IV.items.length) return [];
        const SV = IV.applicableSpan.start - IV.items[0].prefixDisplayParts.map((VV => VV.text)).join("").length,
          gV = IV.applicableSpan.start,
          jV = tV.doc.lineAt(fV),
          ZV = jV.from,
          cV = Math.min(jV.to, fV);
        let bV, kV;
        return SV < ZV ? (bV = ZV, kV = cV) : (bV = SV, kV = gV), [{
          pos: bV,
          end: kV,
          above: !1,
          create: qX(iX(IV.items[0], IV.argumentIndex))
        }]
      }
    }

    function JX(VV, XV) {
      return (PV, tV, pV) => {
        const fV = VV.languageService.getQuickInfoAtPosition(XV, tV);
        if (!fV) return [];
        const IV = fV.textSpan.start,
          SV = fV.textSpan.start + fV.textSpan.length;
        if (tV < IV || tV >= SV) return [];
        if (fV.kind === TV().ScriptElementKind.memberFunctionElement || fV.kind === TV().ScriptElementKind.variableElement && "declare" === fV.kindModifiers) {
          const VV = fV.displayParts.findIndex((VV => "space" === VV.kind)); - 1 !== VV && (fV.displayParts = fV.displayParts.slice(VV));
          const XV = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            PV = fV.displayParts.findIndex((VV => "punctuation" === VV.kind && "(" === VV.text)); - 1 !== PV && (XV.prefixDisplayParts = fV.displayParts.slice(0, PV + 1), fV.displayParts = fV.displayParts.slice(PV + 1));
          const tV = fV.displayParts.findLastIndex((VV => "punctuation" === VV.kind && ")" === VV.text)); - 1 !== tV && (XV.suffixDisplayParts = fV.displayParts.slice(tV), fV.displayParts = fV.displayParts.slice(0, tV));
          let pV = 0,
            gV = [];
          for (const IV of fV.displayParts)
            if (WX.has(IV.text) ? pV++ : dX.has(IV.text) && pV--, "lineBreak" !== IV.kind) {
              if ("space" === IV.kind) {
                if (0 === gV.length) continue;
                gV.push({
                  kind: "space",
                  text: " "
                })
              } else gV.push(IV);
              0 === pV && "," === IV.text && (XV.parameters.push({
                displayParts: gV
              }), gV = [])
            } return gV.length > 0 && XV.parameters.push({
            displayParts: gV
          }), XV.documentation = fV.documentation, [{
            pos: IV,
            end: SV,
            above: !0,
            create: qX(iX(XV))
          }]
        }
        const gV = [];
        for (const VV of fV.displayParts) gV.push({
          str: VV.text,
          style: {
            color: aX.text
          }
        });
        if (fV.documentation) {
          gV.push("\n\n");
          for (const VV of fV.documentation) gV.push({
            str: VV.text,
            style: {
              color: aX.docs
            }
          })
        }
        return [{
          pos: IV,
          end: SV,
          above: !0,
          create: qX(gV)
        }]
      }
    }
    const NX = {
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
      semicolons: TV().SemicolonPreference.Insert
    };
    const RX = fV.i.define(),
      MX = {
        lineNumbers: !0,
        tabSize: 4
      };

    function AX(VV) {
      let {
        isLobbyCode: XV,
        code: PV,
        onChange: SV,
        canEditCode: bV,
        setTemporaryMessage: LV,
        close: EV,
        showTooltips: JV,
        lightMode: NV,
        collabState: MV,
        onRemoteDocChange: AV,
        files: yV,
        activePath: xV,
        pluginName: mV,
        pluginFile: VX,
        pluginSource: PX,
        setActiveDocReplacer: tX,
        showAiHints: fX,
        canAiChangeCode: IX = bV
      } = VV;
      const [SX, gX] = (0, IV.useState)(null), jX = null === MV || void 0 === MV ? void 0 : MV.version, ZX = null === MV || void 0 === MV ? void 0 : MV.clientID, cX = (0, IV.useRef)({
        isLobbyCode: XV,
        files: yV,
        code: PV,
        activePath: xV
      }), bX = (0, IV.useRef)(AV);
      bX.current = AV;
      const kX = (0, IV.useRef)(null),
        LX = (0, IV.useRef)(MV);
      LX.current = MV;
      const TX = (0, IV.useRef)(null),
        eX = (0, IV.useRef)(null),
        sX = (0, IV.useRef)(null),
        YX = (0, IV.useRef)(EV);
      YX.current = EV;
      const UX = (0, IV.useRef)(PV);
      UX.current = PV;
      const EX = (0, IV.useRef)(PX);
      EX.current = PX;
      const KX = function(VV, XV, PV, tV) {
        return PV ? `/plugin-preview/${PV}/${null!==tV&&void 0!==tV?tV:"index.ts"}` : VV ? QX(null !== XV && void 0 !== XV ? XV : YV.k) : BX
      }(XV, xV, mV, VX);
      (0, IV.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: VV,
            files: XV,
            code: PV,
            activePath: tV
          } = cX.current, pV = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: TV().ModuleKind.ESNext,
            moduleResolution: TV().ModuleResolutionKind.Bundler,
            target: TV().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(sV.f).map((VV => [VV.specifier, [VV.typesVfsPath]])))
            }
          }, fV = new Map, IV = [];
          if (VV) {
            const VV = null !== XV && void 0 !== XV ? XV : {
              [YV.k]: PV || "\n"
            };
            for (const [XV, PV] of Object.entries(VV)) {
              const VV = QX(XV);
              fV.set(VV, PV || "\n"), IV.push(VV)
            }
            const pV = QX(null !== tV && void 0 !== tV ? tV : YV.k);
            fV.has(pV) ? fV.set(pV, PV || "\n") : (fV.set(pV, PV || "\n"), IV.push(pV)), fV.set("/node_modules/@bloxd/index.d.ts", ZV.default), IV.push("/node_modules/@bloxd/index.d.ts");
            for (const XV of Object.values(sV.f)) {
              fV.set(XV.typesVfsPath, XV.types), IV.push(XV.typesVfsPath);
              for (const [VV, PV] of Object.entries(XV.files)) {
                const tV = `/plugin-preview/${XV.name}/${VV}`;
                fV.set(tV, PV || "\n"), IV.push(tV)
              }
            }
          } else fV.set(BX, PV || "\n"), IV.push(BX);
          fV.set("/globals.d.ts", VV ? jV.e : gV.e), fV.set("/lib.d.ts", cV.b), IV.push("/globals.d.ts", "/lib.d.ts");
          const SV = kV.b(fV),
            bV = kV.d(SV, IV, TV(), pV);
          gX({
            Uc: bV,
            fsMap: fV
          })
        }()
      }), []), (0, IV.useEffect)((() => {
        var VV, tV;
        if (!SX || !XV) return;
        const {
          Uc: pV,
          fsMap: fV
        } = SX;
        if (function(VV, XV, PV) {
            const tV = new Set;
            for (const [pV, fV] of Object.entries(PV)) {
              const PV = QX(pV);
              tV.add(PV);
              const IV = fV || "\n";
              XV.get(PV) !== IV && (XV.set(PV, IV), lX(VV, PV, IV))
            }
            for (const pV of [...XV.keys()]) "/globals.d.ts" === pV || "/lib.d.ts" === pV || pV.startsWith("/node_modules/") || pV.startsWith("/plugin-preview/") || tV.has(pV) || (XV.delete(pV), VV.getSourceFile(pV) && VV.deleteFile(pV))
          }(pV, fV, null !== yV && void 0 !== yV ? yV : {
            [YV.k]: PV || "\n"
          }), mV) return void lX(pV, KX, PX || "\n");
        const IV = null !== (VV = null === (tV = kX.current) || void 0 === tV ? void 0 : tV.state.doc.toString()) && void 0 !== VV ? VV : PV;
        lX(pV, KX, IV || "\n")
      }), [yV, xV, SX, mV, PX, KX, PV, XV]), (0, IV.useEffect)((() => {
        if (!SX) return;
        const {
          Uc: VV
        } = SX;
        lX(VV, KX, (mV ? PX : PV) || "\n")
      }), [PV, mV, PX, KX, SX]), (0, IV.useEffect)((() => () => {
        eX.current && (eX.current(), eX.current = null)
      }), []), (0, IV.useEffect)((() => (tX(((VV, XV) => {
        if (mV) return !1;
        const PV = kX.current,
          tV = LX.current,
          pV = tV ? (0, UV.A)(tV.docKey) : null;
        if (!PV || !tV || TX.current !== tV.clientID || VV !== pV) return !1;
        const fV = PV.state.doc.toString();
        return fV !== XV && PV.dispatch({
          changes: {
            from: 0,
            to: fV.length,
            insert: XV
          }
        }), !0
      })), () => {
        kX.current = null, TX.current = null, tX(null)
      })), [tX, mV]);
      const WX = XV ? mV ? null : null !== xV && void 0 !== xV ? xV : YV.k : nX.e,
        dX = XX(kX, WX);
      pX(kX, LV), (0, lV.f)("FormatCode", (() => {
        if (!SX || !kX.current || mV) return;
        const {
          Uc: VV,
          fsMap: PV
        } = SX, tV = VV.getSourceFile(KX).getFullText();
        let pV = 0;
        if (XV && yV)
          for (const [XV, SV] of Object.entries(yV)) XV !== (null !== xV && void 0 !== xV ? xV : YV.k) && (pV += SV.length);
        const fV = function(VV, XV, PV, tV, pV) {
          const fV = VV.languageService.getFormattingEditsForDocument(tV, NX);
          if (!fV.length) return OV.b.error("Code is already formatted.");
          fV.sort(((VV, XV) => XV.span.start - VV.span.start));
          let IV = VV.getSourceFile(tV).getFullText();
          for (const SV of fV) IV = IV.slice(0, SV.span.start) + SV.iI + IV.slice(SV.span.start + SV.span.length);
          return IV !== (PV ? (0, CV.m)(IV, pV) : (0, CV.l)(IV)) ? OV.b.error("Formatting the code will go beyond the character limit.") : OV.b.value(IV)
        }(VV, 0, XV, KX, pV);
        if (fV.isError()) return void LV({
          message: fV.asError().message,
          type: "warning"
        });
        const IV = fV.getValue();
        IV && (kX.current.dispatch({
          changes: {
            from: 0,
            to: tV.length,
            insert: IV
          },
          selection: {
            anchor: IV.length
          }
        }), lX(VV, KX, IV), SV(IV))
      }));
      const aX = (0, IV.useMemo)((() => {
        if (!SX) return [];
        const {
          Uc: VV,
          fsMap: PV
        } = SX;
        ! function(VV, XV, PV, tV) {
          if (VV.getSourceFile(PV)) return;
          const pV = tV || "\n";
          XV.set(PV, pV), VV.createFile(PV, pV)
        }(VV, PV, KX, (mV ? EX.current : UX.current) || "\n");
        const IV = XV && oX(mV ? null !== VX && void 0 !== VX ? VX : "index.ts" : xV),
          SV = [(0, pV.c)({
            jsx: !1,
            typescript: IV
          }), fV.h.highest(fV.e.domEventHandlers({
            keydown: VV => "Escape" === VV.key ? (YX.current(), VV.stopPropagation(), !0) : (VV.stopPropagation(), !1)
          })), (0, tV.d)({
            override: [OX(VV, KX)],
            addToOptions: [FX]
          }), rV.m.fromClass(class {
            constructor(VV) {
              this.view = VV, this.timeout = null, this.scheduleParse()
            }
            update(VV) {
              (VV.docChanged || VV.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const VV = this.view.viewport.to;
                (0, DV.rb)(this.view.state, VV) || (0, DV.P)(this.view, VV, BV) || this.scheduleParse()
              }), QV))
            }
          }), ...HV, fV.e.lineWrapping, fV.l.define({
            create: GX(VV, JV, KX),
            update(XV, PV) {
              const tV = PV.effects.some((VV => VV.is(RX)));
              return PV.docChanged || PV.selection || tV ? (lX(VV, KX, PV.state.doc.toString()), GX(VV, JV, KX)(PV.state)) : XV
            },
            provide: VV => fV.w.computeN([VV], (XV => XV.field(VV)))
          }), (0, fV.u)(JX(VV, KX)), (0, nV.h)(hX(XV, VV, KX)), fV.p.fromClass(class {
            constructor(VV) {
              this.view = VV, this.searchPanel = null
            }
            update(VV) {
              const XV = VV.view.dom.querySelector(".cm-search");
              if (XV !== this.searchPanel) {
                if (this.searchPanel = XV, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (VV => {
                  "Escape" === VV.key && (0, wV.e)(this.view), VV.stopPropagation()
                }))
              }
            }
          })];
        fX && !mV && SV.push(CX(XV ? null !== xV && void 0 !== xV ? xV : YV.k : nX.e, IX));
        const gV = LX.current;
        if (gV && !mV) {
          SV.push(... function(VV, XV, PV, tV, pV) {
            let fV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const IV = (0, UV.A)(PV),
              SV = rV.m.fromClass(class {
                constructor(VV) {
                  this.view = VV, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = aV.j.subscribe("codeCollab", (VV => {
                    VV.docKey === IV && VV.type === UV.d.Updates && (VV.updates ? this.applyUpdates(VV.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(VV) {
                  const XV = JSON.parse(VV).map((VV => ({
                    clientID: VV.clientID,
                    changes: KV.ChangeSet.fromJSON(VV.changes)
                  })));
                  XV.length > 0 && (this.view.dispatch((0, FV.e)(this.view.state, XV)), pV && pV(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(VV) {
                  fV && (VV.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const VV = (0, FV.g)(this.view.state);
                  if (this.pushing || !VV.length) return;
                  const XV = Date.now() - this.lastPushTime;
                  if (XV < vV) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), vV - XV)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), zV);
                  const PV = (0, FV.d)(this.view.state),
                    pV = VV.map((VV => ({
                      clientID: VV.clientID,
                      changes: VV.changes.toJSON()
                    }))),
                    fV = JSON.stringify(pV);
                  fV.length <= UV.h ? WV.gameBridge.send("sendCodeCollab", {
                    Xf: UV.c.Push,
                    Pf: IV,
                    tf: PV,
                    Sf: fV
                  }) : (0, iV.postJsonWithMetricsCookiesAndJsonResponse)(`${tV.gsUrl}/code/collab-push`, dV.r["collab-push"].toBuffer({
                    gameNameWithVariation: tV.gameNameWithVariation,
                    lobbyName: tV.lobbyName,
                    docKey: IV,
                    version: PV,
                    updates: fV
                  }), {
                    retries: 0
                  }).catch((VV => {
                    console.error("[CodeCollab] HTTP push failed", VV)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const VV = (0, FV.d)(this.view.state);
                  (0, iV.postJsonWithMetricsCookiesAndJsonResponse)(`${tV.gsUrl}/code/collab-pull`, dV.r["collab-pull"].toBuffer({
                    gameNameWithVariation: tV.gameNameWithVariation,
                    lobbyName: tV.lobbyName,
                    docKey: IV,
                    fromVersion: VV
                  }), {
                    retries: 1
                  }).then((VV => {
                    this.destroyed || (VV.fullDoc ? aV.j.mZ("codeCollabRejoin", {
                      docKey: IV,
                      doc: VV.fullDoc,
                      version: VV.version
                    }) : this.applyUpdates(VV.updates))
                  })).catch((VV => {
                    console.error("[CodeCollab] Pull failed", VV)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const VV = Date.now();
                  if (VV - this.lastCursorSent < uV) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), uV)));
                  this.lastCursorSent = VV;
                  const XV = this.view.state.selection.main;
                  WV.gameBridge.send("sendCodeCollab", {
                    Xf: UV.c.Cursor,
                    Pf: IV,
                    bf: XV.anchor,
                    kf: XV.head
                  })
                }
                destroy() {
                  this.destroyed = !0, aV.j.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, FV.c)({
              startVersion: VV,
              clientID: XV
            }), SV]
          }(jX, ZX, gV.docKey, gV.httpConfig, (VV => {
            var XV;
            null === (XV = bX.current) || void 0 === XV || XV.call(bX, VV)
          }), bV));
          const VV = function(VV, XV) {
            const PV = (0, UV.A)(VV);
            return {
              extensions: [RV],
              connect(VV) {
                if (XV) {
                  const PV = XV.map((VV => hV.of({
                    playerId: VV.playerId,
                    playerName: VV.playerName,
                    colour: VV.colour,
                    anchor: VV.anchor,
                    head: VV.head,
                    lastMoved: Date.now()
                  })));
                  PV.length > 0 && VV.dispatch({
                    effects: PV
                  })
                }
                const tV = aV.j.subscribe("codeCollab", (XV => {
                    if (XV.docKey === PV)
                      if (XV.type === UV.d.RemoteCursor) VV.dispatch({
                        effects: hV.of({
                          playerId: XV.playerId,
                          playerName: XV.playerName,
                          colour: XV.colour,
                          anchor: XV.anchor,
                          head: XV.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (XV.type === UV.d.Presence) {
                      const PV = JSON.parse(XV.peers),
                        tV = new Set(PV.map((VV => VV.playerId))),
                        pV = VV.state.field(RV),
                        fV = [];
                      for (const [VV] of pV.cursors) tV.has(VV) || fV.push(qV.of(VV));
                      fV.length > 0 && VV.dispatch({
                        effects: fV
                      })
                    }
                  })),
                  pV = setInterval((() => {
                    VV.dom.isConnected ? VV.dispatch({
                      effects: GV.of(Date.now())
                    }) : clearInterval(pV)
                  }), oV);
                return () => {
                  aV.j.unsubscribe(tV), clearInterval(pV)
                }
              }
            }
          }(gV.docKey, gV.existingCursors);
          SV.push(...VV.extensions), sX.current = VV.connect
        } else sX.current = null;
        return SV
      }), [XV, SX, JV, jX, ZX, KX, xV, mV, VX, bV, fX, IX]);
      if (!SX || !MV && !mV) return (0, rX.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, rX.jsx)(eV.d, {})
      });
      const iX = mV ? `plugin-${mV}-${null!==VX&&void 0!==VX?VX:"index.ts"}` : MV ? `collab-${MV.clientID}` : `local-${XV}`;
      return (0, rX.jsx)(fV.r, {
        value: mV ? null !== PX && void 0 !== PX ? PX : "" : PV,
        onChange: SV,
        extensions: aX,
        className: "CodeEditorContent",
        theme: NV ? wX : "dark",
        editable: bV && !mV,
        basicSetup: MX,
        onCreateEditor: VV => {
          var XV;
          kX.current = VV, TX.current = null !== (XV = null === MV || void 0 === MV ? void 0 : MV.clientID) && void 0 !== XV ? XV : null, dX(VV), eX.current && eX.current(), sX.current && (eX.current = sX.current(VV))
        }
      }, iX)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);