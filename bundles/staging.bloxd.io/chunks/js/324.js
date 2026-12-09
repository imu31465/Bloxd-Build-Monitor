export const id = 324;
export const ids = [324];
export const modules = {
  44487: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ie,
      g: () => Ke,
      i: () => Ye,
      m: () => Ae,
      n: () => re,
      p: () => ne,
      q: () => oe
    });
    var le = je(42668),
      Me = je(44495);

    function ae(ee, Qe, je, le) {
      switch (Qe) {
        case 5120: {
          let Qe = ee.getInt8(je);
          return le && (Qe = Math.max(Qe / 127, -1)), Qe
        }
        case 5121: {
          let Qe = ee.getUint8(je);
          return le && (Qe /= 255), Qe
        }
        case 5122: {
          let Qe = ee.getInt16(je, !0);
          return le && (Qe = Math.max(Qe / 32767, -1)), Qe
        }
        case 5123: {
          let Qe = ee.getUint16(je, !0);
          return le && (Qe /= 65535), Qe
        }
        case 5131:
          return (0, Me.d)(ee.getUint16(je, !0));
        case 5124:
          return ee.getInt32(je, !0);
        case 5125:
          return ee.getUint32(je, !0);
        case 5126:
          return ee.getFloat32(je, !0);
        default:
          throw new Error(`Invalid component type ${Qe}`)
      }
    }

    function Re(ee, Qe, je, le, ae) {
      switch (Qe) {
        case 5120:
          le && (ae = Math.round(127 * ae)), ee.setInt8(je, ae);
          break;
        case 5121:
          le && (ae = Math.round(255 * ae)), ee.setUint8(je, ae);
          break;
        case 5122:
          le && (ae = Math.round(32767 * ae)), ee.setInt16(je, ae, !0);
          break;
        case 5123:
          le && (ae = Math.round(65535 * ae)), ee.setUint16(je, ae, !0);
          break;
        case 5131:
          ee.setUint16(je, (0, Me.k)(ae), !0);
          break;
        case 5124:
          ee.setInt32(je, ae, !0);
          break;
        case 5125:
          ee.setUint32(je, ae, !0);
          break;
        case 5126:
          ee.setFloat32(je, ae, !0);
          break;
        default:
          throw new Error(`Invalid component type ${Qe}`)
      }
    }

    function ne(ee) {
      switch (ee) {
        case 5120:
        case 5121:
          return 1;
        case 5122:
        case 5123:
        case 5131:
          return 2;
        case 5124:
        case 5125:
        case 5126:
          return 4;
        default:
          throw new Error(`Invalid type '${ee}'`)
      }
    }

    function Ye(ee, Qe, je, le, Me, Ye, re, oe) {
      const Ke = new Array(le),
        ie = new Array(le);
      if (ee instanceof Array) {
        let Me = Qe / 4;
        const ae = je / 4;
        for (let Qe = 0; Qe < Ye; Qe += le) {
          for (let Qe = 0; Qe < le; Qe++) Ke[Qe] = ie[Qe] = ee[Me + Qe];
          oe(ie, Qe);
          for (let Qe = 0; Qe < le; Qe++) Ke[Qe] !== ie[Qe] && (ee[Me + Qe] = ie[Qe]);
          Me += ae
        }
      } else {
        const Ae = ArrayBuffer.isView(ee) ? new DataView(ee.buffer, ee.byteOffset, ee.byteLength) : new DataView(ee),
          we = ne(Me);
        for (let ee = 0; ee < Ye; ee += le) {
          for (let ee = 0, je = Qe; ee < le; ee++, je += we) Ke[ee] = ie[ee] = ae(Ae, Me, je, re);
          oe(ie, ee);
          for (let ee = 0, je = Qe; ee < le; ee++, je += we) Ke[ee] !== ie[ee] && Re(Ae, Me, je, re, ie[ee]);
          Qe += je
        }
      }
    }

    function re(ee, Qe, je, Me, ae, Re, re, oe) {
      const Ke = Qe * ne(je),
        ie = re * Qe;
      if (5126 !== je || ae !== Ke) {
        const le = new Float32Array(ie);
        return Ye(ee, Me, ae, Qe, je, ie, Re, ((ee, je) => {
          for (let Me = 0; Me < Qe; Me++) le[je + Me] = ee[Me]
        })), le
      }
      if (!(ee instanceof Array || ee instanceof Float32Array) || 0 !== Me || ee.length !== ie) {
        if (ee instanceof Array) {
          const Qe = Me / 4;
          return ee.slice(Qe, Qe + ie)
        }
        if (ArrayBuffer.isView(ee)) {
          const Qe = ee.byteOffset + Me;
          return 0 !== (3 & Qe) && (le.d.Warn("Float array must be aligned to 4-bytes border"), oe = !0), oe ? new Float32Array(ee.buffer.slice(Qe, Qe + ie * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(ee.buffer, Qe, ie)
        }
        return new Float32Array(ee, Me, ie)
      }
      return oe ? ee.slice() : ee
    }

    function oe(ee, Qe, je, Me, ae, Re, re) {
      const oe = ne(je),
        Ke = function(ee) {
          switch (ee) {
            case 5120:
              return Int8Array;
            case 5121:
              return Uint8Array;
            case 5122:
              return Int16Array;
            case 5123:
            case 5131:
              return Uint16Array;
            case 5124:
              return Int32Array;
            case 5125:
              return Uint32Array;
            case 5126:
              return Float32Array;
            default:
              throw new Error(`Invalid component type '${ee}'`)
          }
        }(je),
        ie = Re * Qe;
      if (Array.isArray(ee)) {
        if (0 !== (3 & Me) || 0 !== (3 & ae)) throw new Error("byteOffset and byteStride must be a multiple of 4 for number[] data.");
        const le = Me / 4,
          ne = ae / 4;
        if (le + (Re - 1) * ne + Qe > ee.length) throw new Error("Last accessed index is out of bounds.");
        if (ne < Qe) throw new Error("Data stride cannot be smaller than the component size.");
        if (ne !== Qe) {
          const le = new Ke(ie);
          return Ye(ee, Me, ae, Qe, je, ie, !1, ((ee, je) => {
            for (let Me = 0; Me < Qe; Me++) le[je + Me] = ee[Me]
          })), le
        }
        return new Ke(ee.slice(le, le + ie))
      }
      let Ae, we = Me;
      ArrayBuffer.isView(ee) ? (Ae = ee.buffer, we += ee.byteOffset) : Ae = ee;
      if (we + (Re - 1) * ae + Qe * oe > Ae.byteLength) throw new Error("Last accessed byte is out of bounds.");
      const fe = Qe * oe;
      if (ae < fe) throw new Error("Byte stride cannot be smaller than the component's byte size.");
      if (ae !== fe) {
        const ee = new Ke(ie),
          je = new Uint8Array(Ae, we),
          le = new Uint8Array(ee.buffer),
          Me = Qe * oe;
        for (let Qe = 0, ne = 0, Ye = 0; Qe < Re; Qe++, ne += ae, Ye += Me) le.set(je.subarray(ne, ne + Me), Ye);
        return ee
      }
      return 1 !== oe && 0 !== (we & oe - 1) && (le.d.Warn("Array must be aligned to border of element size. Data will be copied."), re = !0), re ? new Ke(Ae.slice(we, we + ie * oe)) : new Ke(Ae, we, ie)
    }

    function Ke(ee, Qe, je, Me, ae, Re, re, oe) {
      const Ke = Qe * ne(je),
        ie = re * Qe;
      if (oe.length !== ie) throw new Error("Output length is not valid");
      if (5126 === je && ae === Ke)
        if (ee instanceof Array) {
          const Qe = Me / 4;
          oe.set(ee, Qe)
        } else if (ArrayBuffer.isView(ee)) {
        const Qe = ee.byteOffset + Me;
        if (0 !== (3 & Qe)) return le.d.Warn("Float array must be aligned to 4-bytes border"), void oe.set(new Float32Array(ee.buffer.slice(Qe, Qe + ie * Float32Array.BYTES_PER_ELEMENT)));
        const je = new Float32Array(ee.buffer, Qe, ie);
        oe.set(je)
      } else {
        const Qe = new Float32Array(ee, Me, ie);
        oe.set(Qe)
      } else Ye(ee, Me, ae, Qe, je, ie, Re, ((ee, je) => {
        for (let le = 0; le < Qe; le++) oe[je + le] = ee[le]
      }))
    }

    function ie(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Array.isArray(ee)) {
        for (let Me = 0; Me < Qe; Me++)
          if (ee[je + Me] - le > 65535) return !0;
        return !1
      }
      return 4 === ee.BYTES_PER_ELEMENT
    }

    function Ae(ee) {
      const Qe = ee.buffer;
      if (Qe instanceof ArrayBuffer) return ee;
      const je = new ArrayBuffer(ee.byteLength);
      return new Uint8Array(je).set(new Uint8Array(Qe, ee.byteOffset, ee.byteLength)), je
    }
  },
  44315: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ge,
      d: () => Se,
      j: () => he,
      g: () => Te,
      n: () => Ue
    });
    class le {
      constructor() {
        this.children = []
      }
      isValid(ee) {
        return !0
      }
      process(ee, Qe, je) {
        let le = "";
        if (this.line) {
          let je = this.line;
          const Me = Qe.processor;
          if (Me) {
            Me.lineProcessor && (je = Me.lineProcessor(je, Qe.isFragment, Qe.processingContext));
            const le = Qe.processor?.attributeKeywordName ?? "attribute",
              ae = Qe.isFragment && Qe.processor?.varyingFragmentKeywordName ? Qe.processor?.varyingFragmentKeywordName : !Qe.isFragment && Qe.processor?.varyingVertexKeywordName ? Qe.processor?.varyingVertexKeywordName : "varying";
            if (!Qe.isFragment && Me.attributeProcessor && this.line.startsWith(le)) je = Me.attributeProcessor(this.line, ee, Qe.processingContext);
            else if (Me.varyingProcessor && (Me.varyingCheck?.(this.line, Qe.isFragment) || !Me.varyingCheck && this.line.startsWith(ae))) je = Me.varyingProcessor(this.line, Qe.isFragment, ee, Qe.processingContext);
            else if (Me.uniformProcessor && Me.uniformRegexp && Me.uniformRegexp.test(this.line)) Qe.lookForClosingBracketForUniformBuffer || (je = Me.uniformProcessor(this.line, Qe.isFragment, ee, Qe.processingContext));
            else if (Me.uniformBufferProcessor && Me.uniformBufferRegexp && Me.uniformBufferRegexp.test(this.line)) Qe.lookForClosingBracketForUniformBuffer || (je = Me.uniformBufferProcessor(this.line, Qe.isFragment, Qe.processingContext), Qe.lookForClosingBracketForUniformBuffer = !0);
            else if (Me.textureProcessor && Me.textureRegexp && Me.textureRegexp.test(this.line)) je = Me.textureProcessor(this.line, Qe.isFragment, ee, Qe.processingContext);
            else if ((Me.uniformProcessor || Me.uniformBufferProcessor) && this.line.startsWith("uniform") && !Qe.lookForClosingBracketForUniformBuffer) {
              /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? Me.uniformProcessor && (je = Me.uniformProcessor(this.line, Qe.isFragment, ee, Qe.processingContext)) : Me.uniformBufferProcessor && (je = Me.uniformBufferProcessor(this.line, Qe.isFragment, Qe.processingContext), Qe.lookForClosingBracketForUniformBuffer = !0)
            }
            Qe.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (Qe.lookForClosingBracketForUniformBuffer = !1, Me.endOfUniformBufferProcessor && (je = Me.endOfUniformBufferProcessor(this.line, Qe.isFragment, Qe.processingContext)))
          }
          le += je + "\n"
        }
        for (const Me of this.children) le += Me.process(ee, Qe, je);
        return this.additionalDefineKey && (ee[this.additionalDefineKey] = this.additionalDefineValue || "true", je[this.additionalDefineKey] = ee[this.additionalDefineKey]), le
      }
    }
    class Me {
      constructor() {
        this._lines = []
      }
      get currentLine() {
        return this._lines[this.lineIndex]
      }
      get canRead() {
        return this.lineIndex < this._lines.length - 1
      }
      set lines(ee) {
        this._lines.length = 0;
        for (const Qe of ee) {
          if (!Qe || "\r" === Qe) continue;
          if ("#" === Qe[0]) {
            this._lines.push(Qe);
            continue
          }
          const ee = Qe.trim();
          if (!ee) continue;
          if (ee.startsWith("//")) {
            this._lines.push(Qe);
            continue
          }
          const je = ee.indexOf(";");
          if (-1 === je) this._lines.push(ee);
          else if (je === ee.length - 1) ee.length > 1 && this._lines.push(ee);
          else {
            const ee = Qe.split(";");
            for (let Qe = 0; Qe < ee.length; Qe++) {
              let je = ee[Qe];
              je && (je = je.trim(), je && this._lines.push(je + (Qe !== ee.length - 1 ? ";" : "")))
            }
          }
        }
      }
    }
    class ae extends le {
      process(ee, Qe, je) {
        for (let le = 0; le < this.children.length; le++) {
          const Me = this.children[le];
          if (Me.isValid(ee)) return Me.process(ee, Qe, je)
        }
        return ""
      }
    }
    class Re extends le {
      isValid(ee) {
        return this.testExpression.isTrue(ee)
      }
    }
    class ne {
      isTrue(ee) {
        return !0
      }
      static postfixToInfix(ee) {
        const Qe = [];
        for (const je of ee)
          if (void 0 === ne._OperatorPriority[je]) Qe.push(je);
          else {
            const ee = Qe[Qe.length - 1],
              le = Qe[Qe.length - 2];
            Qe.length -= 2, Qe.push(`(${le}${je}${ee})`)
          } return Qe[Qe.length - 1]
      }
      static infixToPostfix(ee) {
        const Qe = ne._InfixToPostfixCache.get(ee);
        if (Qe) return Qe.accessTime = Date.now(), Qe.result;
        if (!ee.includes("&&") && !ee.includes("||") && !ee.includes(")") && !ee.includes("(")) return [ee];
        const je = [];
        let le = -1;
        const Me = () => {
            oe = oe.trim(), "" !== oe && (je.push(oe), oe = "")
          },
          ae = ee => {
            le < ne._Stack.length - 1 && (ne._Stack[++le] = ee)
          },
          Re = () => ne._Stack[le],
          Ye = () => -1 === le ? "!!INVALID EXPRESSION!!" : ne._Stack[le--];
        let re = 0,
          oe = "";
        for (; re < ee.length;) {
          const Qe = ee.charAt(re),
            Ke = re < ee.length - 1 ? ee.substring(re, 2 + re) : "";
          if ("(" === Qe) oe = "", ae(Qe);
          else if (")" === Qe) {
            for (Me(); - 1 !== le && "(" !== Re();) je.push(Ye());
            Ye()
          } else if (ne._OperatorPriority[Ke] > 1) {
            for (Me(); - 1 !== le && ne._OperatorPriority[Re()] >= ne._OperatorPriority[Ke];) je.push(Ye());
            ae(Ke), re++
          } else oe += Qe;
          re++
        }
        for (Me(); - 1 !== le;) "(" === Re() ? Ye() : je.push(Ye());
        return ne._InfixToPostfixCache.size >= ne.InfixToPostfixCacheLimitSize && ne.ClearCache(), ne._InfixToPostfixCache.set(ee, {
          result: je,
          accessTime: Date.now()
        }), je
      }
      static ClearCache() {
        const ee = Array.from(ne._InfixToPostfixCache.entries()).sort(((ee, Qe) => ee[1].accessTime - Qe[1].accessTime));
        for (let Qe = 0; Qe < ne.InfixToPostfixCacheCleanupSize; Qe++) ne._InfixToPostfixCache.delete(ee[Qe][0])
      }
    }
    ne.InfixToPostfixCacheLimitSize = 5e4, ne.InfixToPostfixCacheCleanupSize = 25e3, ne._InfixToPostfixCache = new Map, ne._OperatorPriority = {
      ")": 0,
      "(": 1,
      "||": 2,
      "&&": 3
    }, ne._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
    class Ye extends ne {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super(), this.define = ee, this.not = Qe
      }
      isTrue(ee) {
        let Qe = void 0 !== ee[this.define];
        return this.not && (Qe = !Qe), Qe
      }
    }
    class re extends ne {
      isTrue(ee) {
        return this.leftOperand.isTrue(ee) || this.rightOperand.isTrue(ee)
      }
    }
    class oe extends ne {
      isTrue(ee) {
        return this.leftOperand.isTrue(ee) && this.rightOperand.isTrue(ee)
      }
    }
    class Ke extends ne {
      constructor(ee, Qe, je) {
        super(), this.define = ee, this.operand = Qe, this.testValue = je
      }
      toString() {
        return `${this.define} ${this.operand} ${this.testValue}`
      }
      isTrue(ee) {
        let Qe = !1;
        const je = parseInt(void 0 != ee[this.define] ? ee[this.define] : this.define),
          le = parseInt(void 0 != ee[this.testValue] ? ee[this.testValue] : this.testValue);
        if (isNaN(je) || isNaN(le)) return !1;
        switch (this.operand) {
          case ">":
            Qe = je > le;
            break;
          case "<":
            Qe = je < le;
            break;
          case "<=":
            Qe = je <= le;
            break;
          case ">=":
            Qe = je >= le;
            break;
          case "==":
            Qe = je === le;
            break;
          case "!=":
            Qe = je !== le
        }
        return Qe
      }
    }
    var ie = je(44307),
      Ae = je(44300);
    const we = /defined\s*?\((.+?)\)/g,
      fe = /defined\s*?\[(.+?)\]/g,
      Ne = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
      Pe = /__decl__/,
      me = /light\{X\}.(\w*)/g,
      pe = /\{X\}/g,
      ce = [],
      ve = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;

    function Se(ee) {
      ee.processor && ee.processor.initializeShaders && ee.processor.initializeShaders(ee.processingContext)
    }

    function he(ee, Qe, je, le) {
      Qe.processor?.preProcessShaderCode && (ee = Qe.processor.preProcessShaderCode(ee, Qe.isFragment)), Te(ee, Qe, (ee => {
        Qe.processCodeAfterIncludes && (ee = Qe.processCodeAfterIncludes(Qe.isFragment ? "fragment" : "vertex", ee, Qe.defines));
        const Me = function(ee, Qe, je) {
          let le = function(ee, Qe) {
            if (Qe.processor?.noPrecision) return ee;
            const je = Qe.shouldUseHighPrecisionShader; - 1 === ee.indexOf("precision highp float") ? ee = je ? "precision highp float;\n" + ee : "precision mediump float;\n" + ee : je || (ee = ee.replace("precision highp float", "precision mediump float"));
            return ee
          }(ee, Qe);
          if (!Qe.processor) return le;
          if (0 === Qe.processor.shaderLanguage && -1 !== le.indexOf("#version 3") && (le = le.replace("#version 300 es", ""), !Qe.processor.parseGLES3)) return le;
          const Me = Qe.defines,
            ae = Le(Qe, je);
          Qe.processor.preProcessor && (le = Qe.processor.preProcessor(le, Me, ae, Qe.isFragment, Qe.processingContext));
          const Re = {};
          le = ze(le, ae, Qe, Re), Qe.processor.postProcessor && (le = Qe.processor.postProcessor(le, Me, Qe.isFragment, Qe.processingContext, je ? {
            drawBuffersExtensionDisabled: !je.getCaps().drawBuffersExtension
          } : {}, ae, Re));
          je?._features.needShaderCodeInlining && (le = je.inlineShaderCode(le));
          return le
        }(ee, Qe, le);
        je(Me, ee)
      }))
    }

    function Ge(ee, Qe, je) {
      return je.processor && je.processor.finalizeShaders ? je.processor.finalizeShaders(ee, Qe, je.processingContext) : {
        vertexCode: ee,
        fragmentCode: Qe
      }
    }

    function Fe(ee) {
      const Qe = /defined\((.+)\)/.exec(ee);
      if (Qe && Qe.length) return new Ye(Qe[1].trim(), "!" === ee[0]);
      const je = ["==", "!=", ">=", "<=", "<", ">"];
      let le = "",
        Me = 0;
      for (le of je)
        if (Me = ee.indexOf(le), Me > -1) break;
      if (-1 === Me) return new Ye(ee);
      const ae = ee.substring(0, Me).trim(),
        Re = ee.substring(Me + le.length).trim();
      return new Ke(ae, le, Re)
    }

    function ge(ee, Qe) {
      const je = new Re,
        le = ee.substring(0, Qe);
      let Me = ee.substring(Qe);
      return Me = Me.substring(0, (Me.indexOf("//") + 1 || Me.length + 1) - 1).trim(), je.testExpression = "#ifdef" === le ? new Ye(Me) : "#ifndef" === le ? new Ye(Me, !0) : function(ee) {
        ee = ee.replace(we, "defined[$1]");
        const Qe = ne.infixToPostfix(ee),
          je = [];
        for (const Me of Qe)
          if ("||" !== Me && "&&" !== Me) je.push(Me);
          else if (je.length >= 2) {
          let ee = je[je.length - 1],
            Qe = je[je.length - 2];
          je.length -= 2;
          const le = "&&" == Me ? new oe : new re;
          "string" === typeof ee && (ee = ee.replace(fe, "defined($1)")), "string" === typeof Qe && (Qe = Qe.replace(fe, "defined($1)")), le.leftOperand = "string" === typeof Qe ? Fe(Qe) : Qe, le.rightOperand = "string" === typeof ee ? Fe(ee) : ee, je.push(le)
        }
        let le = je[je.length - 1];
        return "string" === typeof le && (le = le.replace(fe, "defined($1)")), "string" === typeof le ? Fe(le) : le
      }(Me), je
    }

    function te(ee, Qe, je, Me) {
      let ae;
      for (; Be(ee, je, Me);) {
        ae = ee.currentLine;
        const Re = ae.substring(0, 5).toLowerCase();
        if ("#else" === Re) {
          const je = new le;
          return Qe.children.push(je), void Be(ee, je, Me)
        }
        if ("#elif" === Re) {
          const ee = ge(ae, 5);
          Qe.children.push(ee), je = ee
        }
      }
    }

    function Be(ee, Qe, je) {
      for (; ee.canRead;) {
        ee.lineIndex++;
        const Me = ee.currentLine;
        if (Me.indexOf("#") >= 0) {
          const le = ve.exec(Me);
          if (le && le.length) {
            switch (le[0]) {
              case "#ifdef": {
                const le = new ae;
                Qe.children.push(le);
                const Re = ge(Me, 6);
                le.children.push(Re), te(ee, le, Re, je);
                break
              }
              case "#else":
              case "#elif":
                return !0;
              case "#endif":
                return !1;
              case "#ifndef": {
                const le = new ae;
                Qe.children.push(le);
                const Re = ge(Me, 7);
                le.children.push(Re), te(ee, le, Re, je);
                break
              }
              case "#if": {
                const le = new ae,
                  Re = ge(Me, 3);
                Qe.children.push(le), le.children.push(Re), te(ee, le, Re, je);
                break
              }
            }
            continue
          }
        }
        const Re = new le;
        if (Re.line = Me, Qe.children.push(Re), "#" === Me[0] && "d" === Me[1]) {
          const ee = Me.replace(";", "").split(" ");
          Re.additionalDefineKey = ee[1], 3 === ee.length && (Re.additionalDefineValue = ee[2])
        }
      }
      return !1
    }

    function ze(ee, Qe, je, ae) {
      const Re = new le,
        ne = new Me;
      return ne.lineIndex = -1, ne.lines = ee.split("\n"), Be(ne, Re, ae), Re.process(Qe, je, ae)
    }

    function Le(ee, Qe) {
      const je = ee.defines,
        le = {};
      for (const Me of je) {
        const ee = Me.replace("#define", "").replace(";", "").trim().split(" ");
        le[ee[0]] = ee.length > 1 ? ee[1] : ""
      }
      return 0 === ee.processor?.shaderLanguage && (le.GL_ES = "true"), le.__VERSION__ = ee.version, le[ee.platformName] = "true", (0, Ae.i)(le, Qe?.isNDCHalfZRange, Qe?.kRe, Qe?.useExactSrgbConversions), le
    }

    function Te(ee, Qe, je) {
      let le;
      for (ce.length = 0; null !== (le = Ne.exec(ee));) ce.push(le);
      let Me = [ee],
        ae = !1;
      for (const ne of ce) {
        let ee = ne[1];
        if (-1 !== ee.indexOf("__decl__") && (ee = ee.replace(Pe, ""), Qe.supportsUniformBuffers && (ee = ee.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), ee += "Declaration"), !Qe.includesShadersStore[ee]) {
          const le = Qe.shadersRepository + "ShadersInclude/" + ee + ".fx";
          return void Ue.loadFile(le, (le => {
            Qe.includesShadersStore[ee] = le, Te(Me.join(""), Qe, je)
          }))
        } {
          let je = Qe.includesShadersStore[ee];
          if (ne[2]) {
            const ee = ne[3].split(",");
            for (let Qe = 0; Qe < ee.length; Qe += 2) {
              const le = new RegExp(ee[Qe], "g"),
                Me = ee[Qe + 1];
              je = je.replace(le, Me)
            }
          }
          if (ne[4]) {
            const ee = ne[5];
            if (-1 !== ee.indexOf("..")) {
              const le = ee.split(".."),
                Me = parseInt(le[0]);
              let ae = parseInt(le[1]),
                Re = je.slice(0);
              je = "", isNaN(ae) && (ae = Qe.indexParameters[le[1]]);
              for (let ee = Me; ee < ae; ee++) Qe.supportsUniformBuffers || (Re = Re.replace(me, ((ee, Qe) => Qe + "{X}"))), je += Re.replace(pe, ee.toString()) + "\n"
            } else Qe.supportsUniformBuffers || (je = je.replace(me, ((ee, Qe) => Qe + "{X}"))), je = je.replace(pe, ee)
          }
          const le = [];
          for (const ee of Me) {
            const Qe = ee.split(ne[0]);
            for (let ee = 0; ee < Qe.length - 1; ee++) le.push(Qe[ee]), le.push(je);
            le.push(Qe[Qe.length - 1])
          }
          Me = le, ae = ae || je.indexOf("#include<") >= 0 || je.indexOf("#include <") >= 0
        }
      }
      ce.length = 0;
      const Re = Me.join("");
      ae ? Te(Re.toString(), Qe, je) : je(Re)
    }
    const Ue = {
      loadFile: (ee, Qe, je, le, Me, ae) => {
        throw (0, ie.m)("FileTools")
      }
    }
  },
  44300: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me,
      e: () => ae,
      i: () => ne,
      k: () => Re,
      m: () => Ye
    });
    var le = je(44307);
    const Me = {};

    function ae(ee, Qe) {
      return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (Qe ? Qe + "\n" : "") + ee
    }

    function Re(ee, Qe, je, ae, Re, ne, Ye) {
      const re = Ye || Me.loadFile;
      if (!re) throw (0, le.m)("FileTools");
      return re(ee, Qe, je, ae, Re, ne)
    }

    function ne(ee, Qe, je, le) {
      if (ee) return Qe ? ee.IS_NDC_HALF_ZRANGE = "" : delete ee.IS_NDC_HALF_ZRANGE, je ? ee.USE_REVERSE_DEPTHBUFFER = "" : delete ee.USE_REVERSE_DEPTHBUFFER, void(le ? ee.USE_EXACT_SRGB_CONVERSIONS = "" : delete ee.USE_EXACT_SRGB_CONVERSIONS);
      {
        let ee = "";
        return Qe && (ee += "#define IS_NDC_HALF_ZRANGE"), je && (ee && (ee += "\n"), ee += "#define USE_REVERSE_DEPTHBUFFER"), le && (ee && (ee += "\n"), ee += "#define USE_EXACT_SRGB_CONVERSIONS"), ee
      }
    }

    function Ye(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        le = arguments.length > 3 ? arguments[3] : void 0;
      switch (ee) {
        case 3: {
          const ee = new Int8Array(Qe);
          return le && ee.set(new Int8Array(le)), ee
        }
        case 0: {
          const ee = new Uint8Array(Qe);
          return le && ee.set(new Uint8Array(le)), ee
        }
        case 4: {
          const ee = "number" !== typeof Qe ? new Int16Array(Qe) : new Int16Array(je ? Qe / 2 : Qe);
          return le && ee.set(new Int16Array(le)), ee
        }
        case 5:
        case 8:
        case 9:
        case 10:
        case 2: {
          const ee = "number" !== typeof Qe ? new Uint16Array(Qe) : new Uint16Array(je ? Qe / 2 : Qe);
          return le && ee.set(new Uint16Array(le)), ee
        }
        case 6: {
          const ee = "number" !== typeof Qe ? new Int32Array(Qe) : new Int32Array(je ? Qe / 4 : Qe);
          return le && ee.set(new Int32Array(le)), ee
        }
        case 7:
        case 11:
        case 12:
        case 13:
        case 14:
        case 15: {
          const ee = "number" !== typeof Qe ? new Uint32Array(Qe) : new Uint32Array(je ? Qe / 4 : Qe);
          return le && ee.set(new Uint32Array(le)), ee
        }
        case 1: {
          const ee = "number" !== typeof Qe ? new Float32Array(Qe) : new Float32Array(je ? Qe / 4 : Qe);
          return le && ee.set(new Float32Array(le)), ee
        }
      }
      const Me = new Uint8Array(Qe);
      return le && Me.set(new Uint8Array(le)), Me
    }
  },
  44307: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => re,
      h: () => oe,
      k: () => Ye,
      m: () => Me
    });
    const le = {};

    function Me(ee) {
      if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !le[ee]) return le[ee] = !0, `${ee} needs to be imported before as it contains a side-effect required by your code.`
    }
    const ae = {};
    let Re = !1,
      ne = 0;

    function Ye(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const le = function() {
        if ((je || Re) && 0 === ne) {
          const je = `${ee}.${Qe}`;
          ae[je] || (ae[je] = !0, console.warn(`[Babylon.js] ${je}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
        }
      };
      return le.__isSideEffectStub = !0, le
    }

    function re(ee) {
      return !!ee && !ee.__isSideEffectStub
    }

    function oe(ee, Qe) {
      return {
        get() {},
        set(ee) {
          Object.defineProperty(this, Qe, {
            value: ee,
            writable: !0,
            configurable: !0,
            enumerable: !0
          })
        },
        configurable: !0,
        enumerable: !0
      }
    }
  },
  44295: (ee, Qe, je) => {
    function le() {
      return "undefined" !== typeof window
    }

    function Me() {
      return "undefined" !== typeof navigator
    }

    function ae() {
      return "undefined" !== typeof document
    }

    function Re(ee) {
      let Qe = "",
        je = ee.firstChild;
      for (; je;) 3 === je.nodeType && (Qe += je.textContent), je = je.nextSibling;
      return Qe
    }
    je.d(Qe, {
      b: () => Re,
      e: () => ae,
      h: () => Me,
      j: () => le
    })
  },
  44476: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le,
      f: () => Me,
      h: () => ae
    });
    class le extends Error {}
    le._setPrototypeOf = Object.setPrototypeOf || ((ee, Qe) => (ee.__proto__ = Qe, ee));
    const Me = {
      MeshInvalidPositionsError: 0,
      UnsupportedTextureError: 1e3,
      GLTFLoaderUnexpectedMagicError: 2e3,
      SceneLoaderError: 3e3,
      LoadFileError: 4e3,
      RequestFileError: 4001,
      ReadFileError: 4002
    };
    class ae extends le {
      constructor(ee, Qe, je) {
        super(ee), this.errorCode = Qe, this.innerError = je, this.name = "RuntimeError", le._setPrototypeOf(this, ae.prototype)
      }
    }
  },
  44462: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Le,
      f: () => pe,
      j: () => ge,
      l: () => Be,
      o: () => Ge,
      p: () => Se,
      q: () => he,
      u: () => We,
      v: () => Fe,
      y: () => ce
    });
    var le = je(44467),
      Me = je(44295),
      ae = je(40942);
    class Re {}
    Re.FilesToLoad = {};
    var ne = je(44476),
      Ye = je(44479),
      re = je(40933),
      oe = je(44300),
      Ke = je(44315),
      ie = je(42668),
      Ae = je(44319),
      we = je(44487);
    const fe = new RegExp(/^data:([^,]+\/[^,]+)?;base64,/i);
    class Ne extends ne.h {
      constructor(ee, Qe) {
        super(ee, ne.f.LoadFileError), this.name = "LoadFileError", ne.c._setPrototypeOf(this, Ne.prototype), Qe instanceof le.b ? this.request = Qe : this.file = Qe
      }
    }
    class Pe extends ne.h {
      constructor(ee, Qe) {
        super(ee, ne.f.RequestFileError), this.request = Qe, this.name = "RequestFileError", ne.c._setPrototypeOf(this, Pe.prototype)
      }
    }
    class me extends ne.h {
      constructor(ee, Qe) {
        super(ee, ne.f.ReadFileError), this.file = Qe, this.name = "ReadFileError", ne.c._setPrototypeOf(this, me.prototype)
      }
    }
    const pe = {
        DefaultRetryStrategy: class {
          static ExponentialBackoff() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
              Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
            return (je, le, Me) => 0 !== le.status || Me >= ee || -1 !== je.indexOf("file:") ? -1 : Math.pow(2, Me) * Qe
          }
        }.ExponentialBackoff(),
        BaseUrl: "",
        CorsBehavior: "anonymous",
        PreprocessUrl: ee => ee,
        ScriptBaseUrl: "",
        ScriptPreprocessUrl: ee => ee,
        CleanUrl: ee => ee = ee.replace(/#/gm, "%23")
      },
      ce = (ee, Qe) => {
        if ((!ee || 0 !== ee.indexOf("data:")) && pe.CorsBehavior)
          if ("string" === typeof pe.CorsBehavior || pe.CorsBehavior instanceof String) Qe.crossOrigin = pe.CorsBehavior;
          else {
            const je = pe.CorsBehavior(ee);
            je && (Qe.crossOrigin = je)
          }
      },
      ve = {
        getRequiredSize: null
      },
      Se = function(ee, Qe, je, Me) {
        let ae, ne = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
          oe = arguments.length > 5 ? arguments[5] : void 0,
          Ke = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : re.b.LastCreatedEngine;
        if ("undefined" === typeof HTMLImageElement && !Ke?._features.forceBitmapOverHTMLImageElement) return je("LoadImage is only supported in web or BabylonNative environments."), null;
        if (Ke?._features.forceBitmapOverHTMLImageElement && "string" !== typeof ee && "undefined" !== typeof Blob) {
          let le;
          if (ee instanceof Blob) le = ee;
          else {
            const Qe = ee instanceof ArrayBuffer ? ee : (0, we.m)(ee);
            le = new Blob([Qe], {
              type: ne
            })
          }
          return Ke.createImageBitmap(le, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...oe
          }).then(Qe).catch((Qe => {
            je && je("Error while trying to load image: " + ee, Qe)
          })), null
        }
        let ie = !1;
        if (ee instanceof ArrayBuffer || ArrayBuffer.isView(ee))
          if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
            let Qe;
            Qe = ee instanceof ArrayBuffer ? ee : (0, we.m)(ee), ae = URL.createObjectURL(new Blob([Qe], {
              type: ne
            })), ie = !0
          } else ae = `data:${ne};base64,` + (0, Ye.h)(ee);
        else ee instanceof Blob ? (ae = URL.createObjectURL(ee), ie = !0) : (ae = pe.CleanUrl(ee), ae = pe.PreprocessUrl(ae));
        const Ae = Qe => {
          if (je) {
            const le = ae || ee.toString();
            je(`Error while trying to load image: ${0===le.indexOf("http")||le.length<=128?le:le.slice(0,128)+"..."}`, Qe)
          }
        };
        if (Ke?._features.forceBitmapOverHTMLImageElement) return Ge(ae, (le => {
          Ke.createImageBitmap(new Blob([le], {
            type: ne
          }), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...oe
          }).then((ee => {
            Qe(ee), ie && URL.revokeObjectURL(ae)
          })).catch((Qe => {
            je && je("Error while trying to load image: " + ee, Qe)
          }))
        }), void 0, Me || void 0, !0, ((ee, Qe) => {
          Ae(Qe)
        })), null;
        const fe = new Image;
        if (ve.getRequiredSize) {
          const Qe = ve.getRequiredSize(ee);
          Qe.width && (fe.width = Qe.width), Qe.height && (fe.height = Qe.height)
        }
        ce(ae, fe);
        const Ne = [],
          Pe = () => {
            for (const ee of Ne) ee.target.removeEventListener(ee.name, ee.handler);
            Ne.length = 0
          };
        Ne.push({
          target: fe,
          name: "load",
          handler: () => {
            Pe(), Qe(fe), ie && fe.src && URL.revokeObjectURL(fe.src)
          }
        }), Ne.push({
          target: fe,
          name: "error",
          handler: ee => {
            Pe(), Ae(ee), ie && fe.src && URL.revokeObjectURL(fe.src)
          }
        }), Ne.push({
          target: document,
          name: "securitypolicyviolation",
          handler: ee => {
            if (ee.blockedURI !== fe.src || "cK" === ee.disposition) return;
            Pe();
            const Qe = new Error(`CSP violation of policy ${ee.effectiveDirective} ${ee.blockedURI}. Current policy is ${ee.originalPolicy}`);
            re.b.UseFallbackTexture = !1, Ae(Qe), ie && fe.src && URL.revokeObjectURL(fe.src), fe.src = ""
          }
        }), (() => {
          for (const ee of Ne) ee.target.addEventListener(ee.name, ee.handler)
        })();
        const me = "blob:" === ae.substring(0, 5),
          Se = "data:" === ae.substring(0, 5),
          he = () => {
            me || Se || !le.b.IsCustomRequestAvailable ? fe.src = ae : Ge(ae, ((ee, Qe, je) => {
              const le = new Blob([ee], {
                  type: !ne && je ? je : ne
                }),
                Me = URL.createObjectURL(le);
              ie = !0, fe.src = Me
            }), void 0, Me || void 0, !0, ((ee, Qe) => {
              Ae(Qe)
            }))
          },
          Fe = () => {
            Me && Me.loadImage(ae, fe)
          };
        if (!me && !Se && Me && Me.enableTexturesOffline) Me.open(Fe, he);
        else {
          if (-1 !== ae.indexOf("file:")) {
            const ee = decodeURIComponent(ae.substring(5).toLowerCase());
            if (Re.FilesToLoad[ee] && "undefined" !== typeof URL) {
              try {
                let Qe;
                try {
                  Qe = URL.createObjectURL(Re.FilesToLoad[ee])
                } catch (ge) {
                  Qe = URL.createObjectURL(Re.FilesToLoad[ee])
                }
                fe.src = Qe, ie = !0
              } catch (te) {
                fe.src = ""
              }
              return fe
            }
          }
          he()
        }
        return fe
      },
      he = (ee, Qe, je, le, Me) => {
        const Re = new FileReader,
          ne = {
            onCompleteObservable: new ae.e,
            abort: () => Re.abort()
          };
        return Re.onloadend = () => ne.onCompleteObservable.notifyObservers(ne), Me && (Re.onerror = () => {
          Me(new me(`Unable to read ${ee.name}`, ee))
        }), Re.onload = ee => {
          Qe(ee.target.result)
        }, je && (Re.onprogress = je), le ? Re.readAsArrayBuffer(ee) : Re.readAsText(ee), ne
      },
      Ge = (ee, Qe, je, le, Me, Ye, re) => {
        if (ee.name) return he(ee, Qe, je, Me, Ye ? ee => {
          Ye(void 0, ee)
        } : void 0);
        const oe = ee;
        if (-1 !== oe.indexOf("file:")) {
          let ee = decodeURIComponent(oe.substring(5).toLowerCase());
          0 === ee.indexOf("./") && (ee = ee.substring(2));
          const le = Re.FilesToLoad[ee];
          if (le) return he(le, Qe, je, Me, Ye ? ee => Ye(void 0, new Ne(ee.message, ee.file)) : void 0)
        }
        const {
          match: Ke,
          type: we
        } = ze(oe);
        if (Ke) {
          const ee = {
            onCompleteObservable: new ae.e,
            abort: () => () => {}
          };
          try {
            const ee = Me ? Le(oe) : Te(oe);
            Qe(ee, void 0, we)
          } catch (ne) {
            Ye ? Ye(void 0, ne) : ie.d.Error(ne.message || "Failed to parse the Data URL")
          }
          return Ae.e.SetImmediate((() => {
            ee.onCompleteObservable.notifyObservers(ee)
          })), ee
        }
        return Fe(oe, ((ee, je) => {
          Qe(ee, je?.responseURL, je?.getResponseHeader("content-type"))
        }), je, le, Me, Ye ? ee => {
          Ye(ee.request, new Ne(ee.message, ee.request))
        } : void 0, re)
      },
      Fe = (ee, Qe, je, Re, ne, Ye, oe) => {
        null !== Re && (Re ?? (Re = re.b.LastCreatedScene?.offlineProvider)), ee = pe.CleanUrl(ee), ee = pe.PreprocessUrl(ee);
        const Ke = pe.BaseUrl + ee;
        let Ae = !1;
        const we = {
            onCompleteObservable: new ae.e,
            abort: () => Ae = !0
          },
          fe = () => {
            let ee, ae = new le.b,
              Re = null;
            const re = () => {
              ae && (je && ae.removeEventListener("progress", je), ee && ae.removeEventListener("readystatechange", ee), ae.removeEventListener("loadend", fe))
            };
            let fe = () => {
              re(), we.onCompleteObservable.notifyObservers(we), we.onCompleteObservable.clear(), je = void 0, ee = null, fe = null, Ye = void 0, oe = void 0, Qe = void 0
            };
            we.abort = () => {
              Ae = !0, fe && fe(), ae && ae.readyState !== (XMLHttpRequest.DONE || 4) && ae.abort(), null !== Re && (clearTimeout(Re), Re = null), ae = null
            };
            const Ne = ee => {
                const Qe = ee.message || "Unknown error";
                Ye && ae ? Ye(new Pe(Qe, ae)) : ie.d.Error(Qe)
              },
              me = ie => {
                if (ae) {
                  if (ae.open("GET", Ke), oe) try {
                    oe(ae)
                  } catch (we) {
                    return void Ne(we)
                  }
                  ne && (ae.responseType = "arraybuffer"), je && ae.addEventListener("progress", je), fe && ae.addEventListener("loadend", fe), ee = () => {
                    if (!Ae && ae && ae.readyState === (XMLHttpRequest.DONE || 4)) {
                      if (ee && ae.removeEventListener("readystatechange", ee), ae.status >= 200 && ae.status < 300 || 0 === ae.status && (!(0, Me.j)() || te())) {
                        const ee = ne ? ae.response : ae.responseText;
                        if (null !== ee) {
                          try {
                            Qe && Qe(ee, ae)
                          } catch (we) {
                            Ne(we)
                          }
                          return
                        }
                      }
                      const je = pe.DefaultRetryStrategy;
                      if (je) {
                        const ee = je(Ke, ae, ie);
                        if (-1 !== ee) return re(), ae = new le.b, void(Re = setTimeout((() => me(ie + 1)), ee))
                      }
                      const oe = new Pe("Error status: " + ae.status + " " + ae.statusText + " - Unable to load " + Ke, ae);
                      Ye && Ye(oe)
                    }
                  }, ae.addEventListener("readystatechange", ee), ae.send()
                }
              };
            me(0)
          };
        if (Re && Re.enableSceneOffline && !ee.startsWith("blob:")) {
          const le = ee => {
              ee && ee.status > 400 ? Ye && Ye(ee) : fe()
            },
            Me = () => {
              Re && Re.loadFile(pe.BaseUrl + ee, (ee => {
                !Ae && Qe && Qe(ee), we.onCompleteObservable.notifyObservers(we)
              }), je ? ee => {
                !Ae && je && je(ee)
              } : void 0, le, ne)
            };
          Re.open(Me, le)
        } else fe();
        return we
      },
      ge = ee => {
        const {
          match: Qe,
          type: je
        } = ze(ee);
        if (Qe) return je || void 0;
        const le = ee.lastIndexOf(".");
        switch (ee.substring(le + 1).toLowerCase()) {
          case "glb":
            return "model/gltf-binary";
          case "bin":
            return "application/octet-stream";
          case "Rk":
            return "model/gltf+json";
          case "jpg":
          case "jpeg":
            return "image/jpeg";
          case "png":
            return "image/png";
          case "webp":
            return "image/webp";
          case "ktx":
            return "image/ktx";
          case "ktx2":
            return "image/ktx2";
          case "avif":
            return "image/avif";
          default:
            return
        }
      },
      te = () => "undefined" !== typeof location && "file:" === location.protocol,
      Be = ee => fe.test(ee),
      ze = ee => {
        const Qe = fe.exec(ee);
        if (null === Qe || 0 === Qe.length) return {
          match: !1,
          type: ""
        };
        return {
          match: !0,
          type: Qe[0].replace("data:", "").replace(";base64,", "")
        }
      };

    function Le(ee) {
      return (0, Ye.b)(ee.split(",")[1])
    }
    const Te = ee => (0, Ye.d)(ee.split(",")[1]);
    let Ue;
    const qe = (ee, Qe, je, le, Me, ae, Re, ne, Ye, re) => {
      Ue = {
        DecodeBase64UrlToBinary: ee,
        DecodeBase64UrlToString: Qe,
        DefaultRetryStrategy: je.DefaultRetryStrategy,
        BaseUrl: je.BaseUrl,
        CorsBehavior: je.CorsBehavior,
        PreprocessUrl: je.PreprocessUrl,
        IsBase64DataUrl: le,
        IsFileURL: Me,
        LoadFile: ae,
        LoadImage: Re,
        ReadFile: ne,
        RequestFile: Ye,
        SetCorsBehavior: re
      }, Object.defineProperty(Ue, "DefaultRetryStrategy", {
        get: function() {
          return je.DefaultRetryStrategy
        },
        set: function(ee) {
          je.DefaultRetryStrategy = ee
        }
      }), Object.defineProperty(Ue, "BaseUrl", {
        get: function() {
          return je.BaseUrl
        },
        set: function(ee) {
          je.BaseUrl = ee
        }
      }), Object.defineProperty(Ue, "PreprocessUrl", {
        get: function() {
          return je.PreprocessUrl
        },
        set: function(ee) {
          je.PreprocessUrl = ee
        }
      }), Object.defineProperty(Ue, "CorsBehavior", {
        get: function() {
          return je.CorsBehavior
        },
        set: function(ee) {
          je.CorsBehavior = ee
        }
      })
    };
    let Je = !1;

    function We() {
      Je || (Je = !0, qe(Le, Te, pe, Be, te, Ge, Se, he, Fe, ce), oe.c.loadFile = Ge, oe.c.loadImage = Se, Ke.n.loadFile = Ge)
    }
  },
  44495: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      g: () => ae,
      k: () => Re
    });
    let le = null;

    function Me() {
      if (le) return le;
      const ee = new ArrayBuffer(4),
        Qe = new Float32Array(ee),
        je = new Uint32Array(ee),
        Me = new Uint32Array(512),
        ae = new Uint32Array(512);
      for (let le = 0; le < 256; ++le) {
        const ee = le - 127;
        ee < -24 ? (Me[le] = 0, Me[256 | le] = 32768, ae[le] = 24, ae[256 | le] = 24) : ee < -14 ? (Me[le] = 1024 >> -ee - 14, Me[256 | le] = 1024 >> -ee - 14 | 32768, ae[le] = -ee - 1, ae[256 | le] = -ee - 1) : ee <= 15 ? (Me[le] = ee + 15 << 10, Me[256 | le] = ee + 15 << 10 | 32768, ae[le] = 13, ae[256 | le] = 13) : ee < 128 ? (Me[le] = 31744, Me[256 | le] = 64512, ae[le] = 24, ae[256 | le] = 24) : (Me[le] = 31744, Me[256 | le] = 64512, ae[le] = 13, ae[256 | le] = 13)
      }
      const Re = new Uint32Array(2048),
        ne = new Uint32Array(64),
        Ye = new Uint32Array(64);
      for (let le = 1; le < 1024; ++le) {
        let ee = le << 13,
          Qe = 0;
        for (; 0 === (8388608 & ee);) ee <<= 1, Qe -= 8388608;
        ee &= -8388609, Qe += 947912704, Re[le] = ee | Qe
      }
      for (let le = 1024; le < 2048; ++le) Re[le] = 939524096 + (le - 1024 << 13);
      for (let le = 1; le < 31; ++le) ne[le] = le << 23;
      ne[31] = 1199570944, ne[32] = 2147483648;
      for (let le = 33; le < 63; ++le) ne[le] = 2147483648 + (le - 32 << 23);
      ne[63] = 3347054592;
      for (let le = 1; le < 64; ++le) 32 !== le && (Ye[le] = 1024);
      return le = {
        floatView: Qe,
        uint32View: je,
        baseTable: Me,
        shiftTable: ae,
        mantissaTable: Re,
        exponentTable: ne,
        offsetTable: Ye
      }, le
    }
    const ae = 65504;

    function Re(ee) {
      const Qe = Me();
      Qe.floatView[0] = ee;
      const je = Qe.uint32View[0],
        le = je >> 23 & 511;
      return Qe.baseTable[le] + ((8388607 & je) >> Qe.shiftTable[le])
    }

    function ne(ee) {
      const Qe = Me();
      return Qe.uint32View[0] = Qe.mantissaTable[Qe.offsetTable[ee >> 10] + (1023 & ee)] + Qe.exponentTable[ee >> 10], Qe.floatView[0]
    }
  },
  44479: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae,
      d: () => Me,
      h: () => le
    });
    const le = ee => {
        const Qe = ArrayBuffer.isView(ee) ? new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength) : new Uint8Array(ee);
        return "function" === typeof Qe.toBase64 ? Qe.toBase64() : function(ee) {
          const Qe = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
          let je, le, Me, ae, Re, ne, Ye, re = "",
            oe = 0;
          for (; oe < ee.length;) je = ee[oe++], le = oe < ee.length ? ee[oe++] : Number.NaN, Me = oe < ee.length ? ee[oe++] : Number.NaN, ae = je >> 2, Re = (3 & je) << 4 | le >> 4, ne = (15 & le) << 2 | Me >> 6, Ye = 63 & Me, isNaN(le) ? ne = Ye = 64 : isNaN(Me) && (Ye = 64), re += Qe.charAt(ae) + Qe.charAt(Re) + Qe.charAt(ne) + Qe.charAt(Ye);
          return re
        }(Qe)
      },
      Me = ee => atob(ee),
      ae = ee => "function" === typeof Uint8Array.fromBase64 ? Uint8Array.fromBase64(ee).buffer : function(ee) {
        const Qe = Me(ee),
          je = Qe.length,
          le = new Uint8Array(new ArrayBuffer(je));
        for (let Me = 0; Me < je; Me++) le[Me] = Qe.charCodeAt(Me);
        return le.buffer
      }(ee)
  },
  44319: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me,
      h: () => Re
    });
    let le = [];
    class Me {
      static SetImmediate(ee) {
        0 === le.length && setTimeout((() => {
          const ee = le;
          le = [];
          for (const Qe of ee) Qe()
        }), 1), le.push(ee)
      }
    }

    function ae(ee, Qe, je) {
      try {
        if (ee()) return Qe(), !0
      } catch (le) {
        return je?.(le), !0
      }
      return !1
    }
    const Re = function(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
        Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
        Re = arguments.length > 6 ? arguments[6] : void 0;
      if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && ae(ee, Qe, je)) return null;
      const ne = setInterval((() => {
        ae(ee, Qe, je) ? clearInterval(ne) : (Me -= le, Me < 0 && (clearInterval(ne), je?.(new Error("Operation timed out after maximum retries. " + (Re || "")), !0)))
      }), le);
      return () => clearInterval(ne)
    }
  },
  44467: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le
    });
    class le {
      constructor() {
        this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
      }
      static get IsCustomRequestAvailable() {
        return Object.keys(le.CustomRequestHeaders).length > 0 || le.CustomRequestModifiers.length > 0
      }
      static _CleanUrl(ee) {
        return ee = (ee = ee.replace("file:http:", "http:")).replace("file:https:", "https:")
      }
      static _ShouldSkipRequestModifications(ee) {
        return le.SkipRequestModificationForBabylonCDN && (ee.includes("preview.babylonjs.com") || ee.includes("cdn.babylonjs.com"))
      }
      static _CollectCustomizations(ee) {
        const Qe = {
          ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
        };
        if (le._ShouldSkipRequestModifications(ee)) return {
          url: ee,
          headers: Qe
        };
        for (const Me in le.CustomRequestHeaders) {
          const ee = le.CustomRequestHeaders[Me];
          ee && (Qe[Me] = ee)
        }
        const je = {
          setRequestHeader: (ee, je) => {
            Qe[ee] = je
          }
        };
        for (const Me of le.CustomRequestModifiers) {
          if (le._ShouldSkipRequestModifications(ee)) break;
          const Qe = Me(je, ee);
          "string" === typeof Qe && (ee = Qe)
        }
        return {
          url: ee,
          headers: Qe
        }
      }
      static async FetchAsync(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const je = Qe.method ?? "GET";
        if ("undefined" !== typeof fetch) {
          const {
            url: Me,
            headers: ae
          } = le._CollectCustomizations(le._CleanUrl(ee), Qe.headers ?? {});
          return await fetch(Me, {
            method: je,
            headers: ae,
            body: Qe.body ?? void 0
          })
        }
        return await new Promise(((Me, ae) => {
          const Re = new le;
          Re.responseType = "arraybuffer", Re.addEventListener("readystatechange", (() => {
            if (4 === Re.readyState)
              if (Re.status >= 200 && Re.status < 300) {
                const ee = "undefined" !== typeof Headers ? new Headers : void 0,
                  Qe = Re.getResponseHeader("Content-Type");
                Qe && ee && ee.set("Content-Type", Qe), "undefined" !== typeof Response ? Me(new Response(Re.response, {
                  status: Re.status,
                  statusText: Re.statusText,
                  headers: ee
                })) : Me({
                  ok: !0,
                  status: Re.status,
                  statusText: Re.statusText,
                  headers: {
                    get: ee => Re.getResponseHeader(ee)
                  },
                  arrayBuffer: async () => await Promise.resolve(Re.response)
                })
              } else ae(new Error(`HTTP ${Re.status} loading '${Re.requestURL}': ${Re.statusText}`))
          })), Re.open(je, ee, Qe.headers), Re.send(Qe.body ?? null)
        }))
      }
      get requestURL() {
        return this._requestURL
      }
      get onprogress() {
        return this._xhr.onprogress
      }
      set onprogress(ee) {
        this._xhr.onprogress = ee
      }
      get readyState() {
        return this._xhr.readyState
      }
      get status() {
        return this._xhr.status
      }
      get statusText() {
        return this._xhr.statusText
      }
      get response() {
        return this._xhr.response
      }
      get responseURL() {
        return this._xhr.responseURL
      }
      get responseText() {
        return this._xhr.responseText
      }
      get responseType() {
        return this._xhr.responseType
      }
      set responseType(ee) {
        this._xhr.responseType = ee
      }
      get timeout() {
        return this._xhr.timeout
      }
      set timeout(ee) {
        this._xhr.timeout = ee
      }
      addEventListener(ee, Qe, je) {
        this._xhr.addEventListener(ee, Qe, je)
      }
      removeEventListener(ee, Qe, je) {
        this._xhr.removeEventListener(ee, Qe, je)
      }
      abort() {
        this._xhr.abort()
      }
      send(ee) {
        this._xhr.send(ee)
      }
      open(ee, Qe, je) {
        const {
          url: Me,
          headers: ae
        } = le._CollectCustomizations(Qe, je);
        this._requestURL = le._CleanUrl(Me), this._xhr.open(ee, this._requestURL, !0);
        for (const le in ae) this._xhr.setRequestHeader(le, ae[le])
      }
      setRequestHeader(ee, Qe) {
        this._xhr.setRequestHeader(ee, Qe)
      }
      getResponseHeader(ee) {
        return this._xhr.getResponseHeader(ee)
      }
    }
    le.CustomRequestHeaders = {}, le.CustomRequestModifiers = new Array, le.SkipRequestModificationForBabylonCDN = !0
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);