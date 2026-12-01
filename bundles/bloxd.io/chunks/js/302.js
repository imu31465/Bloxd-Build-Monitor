export const id = 302;
export const ids = [302];
export const modules = {
  43080: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ke,
      f: () => Ke,
      j: () => Fe,
      k: () => ie,
      l: () => ge,
      o: () => Qe,
      r: () => Ue
    });
    var Be = Pe(41287),
      fe = Pe(43083);

    function Ee(ee, Me, Pe, Be) {
      switch (Me) {
        case 5120: {
          let Me = ee.getInt8(Pe);
          return Be && (Me = Math.max(Me / 127, -1)), Me
        }
        case 5121: {
          let Me = ee.getUint8(Pe);
          return Be && (Me /= 255), Me
        }
        case 5122: {
          let Me = ee.getInt16(Pe, !0);
          return Be && (Me = Math.max(Me / 32767, -1)), Me
        }
        case 5123: {
          let Me = ee.getUint16(Pe, !0);
          return Be && (Me /= 65535), Me
        }
        case 5131:
          return (0, fe.c)(ee.getUint16(Pe, !0));
        case 5124:
          return ee.getInt32(Pe, !0);
        case 5125:
          return ee.getUint32(Pe, !0);
        case 5126:
          return ee.getFloat32(Pe, !0);
        default:
          throw new Error(`Invalid component type ${Me}`)
      }
    }

    function Ne(ee, Me, Pe, Be, Ee) {
      switch (Me) {
        case 5120:
          Be && (Ee = Math.round(127 * Ee)), ee.setInt8(Pe, Ee);
          break;
        case 5121:
          Be && (Ee = Math.round(255 * Ee)), ee.setUint8(Pe, Ee);
          break;
        case 5122:
          Be && (Ee = Math.round(32767 * Ee)), ee.setInt16(Pe, Ee, !0);
          break;
        case 5123:
          Be && (Ee = Math.round(65535 * Ee)), ee.setUint16(Pe, Ee, !0);
          break;
        case 5131:
          ee.setUint16(Pe, (0, fe.h)(Ee), !0);
          break;
        case 5124:
          ee.setInt32(Pe, Ee, !0);
          break;
        case 5125:
          ee.setUint32(Pe, Ee, !0);
          break;
        case 5126:
          ee.setFloat32(Pe, Ee, !0);
          break;
        default:
          throw new Error(`Invalid component type ${Me}`)
      }
    }

    function Qe(ee) {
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

    function Fe(ee, Me, Pe, Be, fe, Fe, ge, Ue) {
      const Ke = new Array(Be),
        ke = new Array(Be);
      if (ee instanceof Array) {
        let fe = Me / 4;
        const Ee = Pe / 4;
        for (let Me = 0; Me < Fe; Me += Be) {
          for (let Me = 0; Me < Be; Me++) Ke[Me] = ke[Me] = ee[fe + Me];
          Ue(ke, Me);
          for (let Me = 0; Me < Be; Me++) Ke[Me] !== ke[Me] && (ee[fe + Me] = ke[Me]);
          fe += Ee
        }
      } else {
        const ie = ArrayBuffer.isView(ee) ? new DataView(ee.buffer, ee.byteOffset, ee.byteLength) : new DataView(ee),
          de = Qe(fe);
        for (let ee = 0; ee < Fe; ee += Be) {
          for (let ee = 0, Pe = Me; ee < Be; ee++, Pe += de) Ke[ee] = ke[ee] = Ee(ie, fe, Pe, ge);
          Ue(ke, ee);
          for (let ee = 0, Pe = Me; ee < Be; ee++, Pe += de) Ke[ee] !== ke[ee] && Ne(ie, fe, Pe, ge, ke[ee]);
          Me += Pe
        }
      }
    }

    function ge(ee, Me, Pe, fe, Ee, Ne, ge, Ue) {
      const Ke = Me * Qe(Pe),
        ke = ge * Me;
      if (5126 !== Pe || Ee !== Ke) {
        const Be = new Float32Array(ke);
        return Fe(ee, fe, Ee, Me, Pe, ke, Ne, ((ee, Pe) => {
          for (let fe = 0; fe < Me; fe++) Be[Pe + fe] = ee[fe]
        })), Be
      }
      if (!(ee instanceof Array || ee instanceof Float32Array) || 0 !== fe || ee.length !== ke) {
        if (ee instanceof Array) {
          const Me = fe / 4;
          return ee.slice(Me, Me + ke)
        }
        if (ArrayBuffer.isView(ee)) {
          const Me = ee.byteOffset + fe;
          return 0 !== (3 & Me) && (Be.d.Warn("Float array must be aligned to 4-bytes border"), Ue = !0), Ue ? new Float32Array(ee.buffer.slice(Me, Me + ke * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(ee.buffer, Me, ke)
        }
        return new Float32Array(ee, fe, ke)
      }
      return Ue ? ee.slice() : ee
    }

    function Ue(ee, Me, Pe, fe, Ee, Ne, ge) {
      const Ue = Qe(Pe),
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
        }(Pe),
        ke = Ne * Me;
      if (Array.isArray(ee)) {
        if (0 !== (3 & fe) || 0 !== (3 & Ee)) throw new Error("byteOffset and byteStride must be a multiple of 4 for number[] data.");
        const Be = fe / 4,
          Qe = Ee / 4;
        if (Be + (Ne - 1) * Qe + Me > ee.length) throw new Error("Last accessed index is out of bounds.");
        if (Qe < Me) throw new Error("Data stride cannot be smaller than the component size.");
        if (Qe !== Me) {
          const Be = new Ke(ke);
          return Fe(ee, fe, Ee, Me, Pe, ke, !1, ((ee, Pe) => {
            for (let fe = 0; fe < Me; fe++) Be[Pe + fe] = ee[fe]
          })), Be
        }
        return new Ke(ee.slice(Be, Be + ke))
      }
      let ie, de = fe;
      ArrayBuffer.isView(ee) ? (ie = ee.buffer, de += ee.byteOffset) : ie = ee;
      if (de + (Ne - 1) * Ee + Me * Ue > ie.byteLength) throw new Error("Last accessed byte is out of bounds.");
      const me = Me * Ue;
      if (Ee < me) throw new Error("Byte stride cannot be smaller than the component's byte size.");
      if (Ee !== me) {
        const ee = new Ke(ke),
          Pe = new Uint8Array(ie, de),
          Be = new Uint8Array(ee.buffer),
          fe = Me * Ue;
        for (let Me = 0, Qe = 0, Fe = 0; Me < Ne; Me++, Qe += Ee, Fe += fe) Be.set(Pe.subarray(Qe, Qe + fe), Fe);
        return ee
      }
      return 1 !== Ue && 0 !== (de & Ue - 1) && (Be.d.Warn("Array must be aligned to border of element size. Data will be copied."), ge = !0), ge ? new Ke(ie.slice(de, de + ke * Ue)) : new Ke(ie, de, ke)
    }

    function Ke(ee, Me, Pe, fe, Ee, Ne, ge, Ue) {
      const Ke = Me * Qe(Pe),
        ke = ge * Me;
      if (Ue.length !== ke) throw new Error("Output length is not valid");
      if (5126 === Pe && Ee === Ke)
        if (ee instanceof Array) {
          const Me = fe / 4;
          Ue.set(ee, Me)
        } else if (ArrayBuffer.isView(ee)) {
        const Me = ee.byteOffset + fe;
        if (0 !== (3 & Me)) return Be.d.Warn("Float array must be aligned to 4-bytes border"), void Ue.set(new Float32Array(ee.buffer.slice(Me, Me + ke * Float32Array.BYTES_PER_ELEMENT)));
        const Pe = new Float32Array(ee.buffer, Me, ke);
        Ue.set(Pe)
      } else {
        const Me = new Float32Array(ee, fe, ke);
        Ue.set(Me)
      } else Fe(ee, fe, Ee, Me, Pe, ke, Ne, ((ee, Pe) => {
        for (let Be = 0; Be < Me; Be++) Ue[Pe + Be] = ee[Be]
      }))
    }

    function ke(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Array.isArray(ee)) {
        for (let fe = 0; fe < Me; fe++)
          if (ee[Pe + fe] - Be > 65535) return !0;
        return !1
      }
      return 4 === ee.BYTES_PER_ELEMENT
    }

    function ie(ee) {
      const Me = ee.buffer;
      if (Me instanceof ArrayBuffer) return ee;
      const Pe = new ArrayBuffer(ee.byteLength);
      return new Uint8Array(Pe).set(new Uint8Array(Me, ee.byteOffset, ee.byteLength)), Pe
    }
  },
  42900: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => be,
      d: () => Ie,
      f: () => De,
      e: () => Je,
      j: () => Xe
    });
    class Be {
      constructor() {
        this.children = []
      }
      isValid(ee) {
        return !0
      }
      process(ee, Me, Pe) {
        let Be = "";
        if (this.line) {
          let Pe = this.line;
          const fe = Me.processor;
          if (fe) {
            fe.lineProcessor && (Pe = fe.lineProcessor(Pe, Me.isFragment, Me.processingContext));
            const Be = Me.processor?.attributeKeywordName ?? "attribute",
              Ee = Me.isFragment && Me.processor?.varyingFragmentKeywordName ? Me.processor?.varyingFragmentKeywordName : !Me.isFragment && Me.processor?.varyingVertexKeywordName ? Me.processor?.varyingVertexKeywordName : "varying";
            if (!Me.isFragment && fe.attributeProcessor && this.line.startsWith(Be)) Pe = fe.attributeProcessor(this.line, ee, Me.processingContext);
            else if (fe.varyingProcessor && (fe.varyingCheck?.(this.line, Me.isFragment) || !fe.varyingCheck && this.line.startsWith(Ee))) Pe = fe.varyingProcessor(this.line, Me.isFragment, ee, Me.processingContext);
            else if (fe.uniformProcessor && fe.uniformRegexp && fe.uniformRegexp.test(this.line)) Me.lookForClosingBracketForUniformBuffer || (Pe = fe.uniformProcessor(this.line, Me.isFragment, ee, Me.processingContext));
            else if (fe.uniformBufferProcessor && fe.uniformBufferRegexp && fe.uniformBufferRegexp.test(this.line)) Me.lookForClosingBracketForUniformBuffer || (Pe = fe.uniformBufferProcessor(this.line, Me.isFragment, Me.processingContext), Me.lookForClosingBracketForUniformBuffer = !0);
            else if (fe.textureProcessor && fe.textureRegexp && fe.textureRegexp.test(this.line)) Pe = fe.textureProcessor(this.line, Me.isFragment, ee, Me.processingContext);
            else if ((fe.uniformProcessor || fe.uniformBufferProcessor) && this.line.startsWith("uniform") && !Me.lookForClosingBracketForUniformBuffer) {
              /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? fe.uniformProcessor && (Pe = fe.uniformProcessor(this.line, Me.isFragment, ee, Me.processingContext)) : fe.uniformBufferProcessor && (Pe = fe.uniformBufferProcessor(this.line, Me.isFragment, Me.processingContext), Me.lookForClosingBracketForUniformBuffer = !0)
            }
            Me.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (Me.lookForClosingBracketForUniformBuffer = !1, fe.endOfUniformBufferProcessor && (Pe = fe.endOfUniformBufferProcessor(this.line, Me.isFragment, Me.processingContext)))
          }
          Be += Pe + "\n"
        }
        for (const fe of this.children) Be += fe.process(ee, Me, Pe);
        return this.additionalDefineKey && (ee[this.additionalDefineKey] = this.additionalDefineValue || "true", Pe[this.additionalDefineKey] = ee[this.additionalDefineKey]), Be
      }
    }
    class fe {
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
        for (const Me of ee) {
          if (!Me || "\r" === Me) continue;
          if ("#" === Me[0]) {
            this._lines.push(Me);
            continue
          }
          const ee = Me.trim();
          if (!ee) continue;
          if (ee.startsWith("//")) {
            this._lines.push(Me);
            continue
          }
          const Pe = ee.indexOf(";");
          if (-1 === Pe) this._lines.push(ee);
          else if (Pe === ee.length - 1) ee.length > 1 && this._lines.push(ee);
          else {
            const ee = Me.split(";");
            for (let Me = 0; Me < ee.length; Me++) {
              let Pe = ee[Me];
              Pe && (Pe = Pe.trim(), Pe && this._lines.push(Pe + (Me !== ee.length - 1 ? ";" : "")))
            }
          }
        }
      }
    }
    class Ee extends Be {
      process(ee, Me, Pe) {
        for (let Be = 0; Be < this.children.length; Be++) {
          const fe = this.children[Be];
          if (fe.isValid(ee)) return fe.process(ee, Me, Pe)
        }
        return ""
      }
    }
    class Ne extends Be {
      isValid(ee) {
        return this.testExpression.isTrue(ee)
      }
    }
    class Qe {
      isTrue(ee) {
        return !0
      }
      static postfixToInfix(ee) {
        const Me = [];
        for (const Pe of ee)
          if (void 0 === Qe._OperatorPriority[Pe]) Me.push(Pe);
          else {
            const ee = Me[Me.length - 1],
              Be = Me[Me.length - 2];
            Me.length -= 2, Me.push(`(${Be}${Pe}${ee})`)
          } return Me[Me.length - 1]
      }
      static infixToPostfix(ee) {
        const Me = Qe._InfixToPostfixCache.get(ee);
        if (Me) return Me.accessTime = Date.now(), Me.result;
        if (!ee.includes("&&") && !ee.includes("||") && !ee.includes(")") && !ee.includes("(")) return [ee];
        const Pe = [];
        let Be = -1;
        const fe = () => {
            Ue = Ue.trim(), "" !== Ue && (Pe.push(Ue), Ue = "")
          },
          Ee = ee => {
            Be < Qe._Stack.length - 1 && (Qe._Stack[++Be] = ee)
          },
          Ne = () => Qe._Stack[Be],
          Fe = () => -1 === Be ? "!!INVALID EXPRESSION!!" : Qe._Stack[Be--];
        let ge = 0,
          Ue = "";
        for (; ge < ee.length;) {
          const Me = ee.charAt(ge),
            Ke = ge < ee.length - 1 ? ee.substring(ge, 2 + ge) : "";
          if ("(" === Me) Ue = "", Ee(Me);
          else if (")" === Me) {
            for (fe(); - 1 !== Be && "(" !== Ne();) Pe.push(Fe());
            Fe()
          } else if (Qe._OperatorPriority[Ke] > 1) {
            for (fe(); - 1 !== Be && Qe._OperatorPriority[Ne()] >= Qe._OperatorPriority[Ke];) Pe.push(Fe());
            Ee(Ke), ge++
          } else Ue += Me;
          ge++
        }
        for (fe(); - 1 !== Be;) "(" === Ne() ? Fe() : Pe.push(Fe());
        return Qe._InfixToPostfixCache.size >= Qe.InfixToPostfixCacheLimitSize && Qe.ClearCache(), Qe._InfixToPostfixCache.set(ee, {
          result: Pe,
          accessTime: Date.now()
        }), Pe
      }
      static ClearCache() {
        const ee = Array.from(Qe._InfixToPostfixCache.entries()).sort(((ee, Me) => ee[1].accessTime - Me[1].accessTime));
        for (let Me = 0; Me < Qe.InfixToPostfixCacheCleanupSize; Me++) Qe._InfixToPostfixCache.delete(ee[Me][0])
      }
    }
    Qe.InfixToPostfixCacheLimitSize = 5e4, Qe.InfixToPostfixCacheCleanupSize = 25e3, Qe._InfixToPostfixCache = new Map, Qe._OperatorPriority = {
      ")": 0,
      "(": 1,
      "||": 2,
      "&&": 3
    }, Qe._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
    class Fe extends Qe {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super(), this.define = ee, this.not = Me
      }
      isTrue(ee) {
        let Me = void 0 !== ee[this.define];
        return this.not && (Me = !Me), Me
      }
    }
    class ge extends Qe {
      isTrue(ee) {
        return this.leftOperand.isTrue(ee) || this.rightOperand.isTrue(ee)
      }
    }
    class Ue extends Qe {
      isTrue(ee) {
        return this.leftOperand.isTrue(ee) && this.rightOperand.isTrue(ee)
      }
    }
    class Ke extends Qe {
      constructor(ee, Me, Pe) {
        super(), this.define = ee, this.operand = Me, this.testValue = Pe
      }
      toString() {
        return `${this.define} ${this.operand} ${this.testValue}`
      }
      isTrue(ee) {
        let Me = !1;
        const Pe = parseInt(void 0 != ee[this.define] ? ee[this.define] : this.define),
          Be = parseInt(void 0 != ee[this.testValue] ? ee[this.testValue] : this.testValue);
        if (isNaN(Pe) || isNaN(Be)) return !1;
        switch (this.operand) {
          case ">":
            Me = Pe > Be;
            break;
          case "<":
            Me = Pe < Be;
            break;
          case "<=":
            Me = Pe <= Be;
            break;
          case ">=":
            Me = Pe >= Be;
            break;
          case "==":
            Me = Pe === Be;
            break;
          case "!=":
            Me = Pe !== Be
        }
        return Me
      }
    }
    var ke = Pe(42895),
      ie = Pe(42889);
    const de = /defined\s*?\((.+?)\)/g,
      me = /defined\s*?\[(.+?)\]/g,
      Oe = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
      Re = /__decl__/,
      ue = /light\{X\}.(\w*)/g,
      Ze = /\{X\}/g,
      Se = [],
      re = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;

    function Ie(ee) {
      ee.processor && ee.processor.initializeShaders && ee.processor.initializeShaders(ee.processingContext)
    }

    function De(ee, Me, Pe, Be) {
      Me.processor?.preProcessShaderCode && (ee = Me.processor.preProcessShaderCode(ee, Me.isFragment)), Je(ee, Me, (ee => {
        Me.processCodeAfterIncludes && (ee = Me.processCodeAfterIncludes(Me.isFragment ? "fragment" : "vertex", ee, Me.defines));
        const fe = function(ee, Me, Pe) {
          let Be = function(ee, Me) {
            if (Me.processor?.noPrecision) return ee;
            const Pe = Me.shouldUseHighPrecisionShader; - 1 === ee.indexOf("precision highp float") ? ee = Pe ? "precision highp float;\n" + ee : "precision mediump float;\n" + ee : Pe || (ee = ee.replace("precision highp float", "precision mediump float"));
            return ee
          }(ee, Me);
          if (!Me.processor) return Be;
          if (0 === Me.processor.shaderLanguage && -1 !== Be.indexOf("#version 3") && (Be = Be.replace("#version 300 es", ""), !Me.processor.parseGLES3)) return Be;
          const fe = Me.defines,
            Ee = we(Me, Pe);
          Me.processor.preProcessor && (Be = Me.processor.preProcessor(Be, fe, Ee, Me.isFragment, Me.processingContext));
          const Ne = {};
          Be = oe(Be, Ee, Me, Ne), Me.processor.postProcessor && (Be = Me.processor.postProcessor(Be, fe, Me.isFragment, Me.processingContext, Pe ? {
            drawBuffersExtensionDisabled: !Pe.getCaps().drawBuffersExtension
          } : {}, Ee, Ne));
          Pe?._features.needShaderCodeInlining && (Be = Pe.inlineShaderCode(Be));
          return Be
        }(ee, Me, Be);
        Pe(fe, ee)
      }))
    }

    function be(ee, Me, Pe) {
      return Pe.processor && Pe.processor.finalizeShaders ? Pe.processor.finalizeShaders(ee, Me, Pe.processingContext) : {
        vertexCode: ee,
        fragmentCode: Me
      }
    }

    function ve(ee) {
      const Me = /defined\((.+)\)/.exec(ee);
      if (Me && Me.length) return new Fe(Me[1].trim(), "!" === ee[0]);
      const Pe = ["==", "!=", ">=", "<=", "<", ">"];
      let Be = "",
        fe = 0;
      for (Be of Pe)
        if (fe = ee.indexOf(Be), fe > -1) break;
      if (-1 === fe) return new Fe(ee);
      const Ee = ee.substring(0, fe).trim(),
        Ne = ee.substring(fe + Be.length).trim();
      return new Ke(Ee, Be, Ne)
    }

    function ne(ee, Me) {
      const Pe = new Ne,
        Be = ee.substring(0, Me);
      let fe = ee.substring(Me);
      return fe = fe.substring(0, (fe.indexOf("//") + 1 || fe.length + 1) - 1).trim(), Pe.testExpression = "#ifdef" === Be ? new Fe(fe) : "#ifndef" === Be ? new Fe(fe, !0) : function(ee) {
        ee = ee.replace(de, "defined[$1]");
        const Me = Qe.infixToPostfix(ee),
          Pe = [];
        for (const fe of Me)
          if ("||" !== fe && "&&" !== fe) Pe.push(fe);
          else if (Pe.length >= 2) {
          let ee = Pe[Pe.length - 1],
            Me = Pe[Pe.length - 2];
          Pe.length -= 2;
          const Be = "&&" == fe ? new Ue : new ge;
          "string" === typeof ee && (ee = ee.replace(me, "defined($1)")), "string" === typeof Me && (Me = Me.replace(me, "defined($1)")), Be.leftOperand = "string" === typeof Me ? ve(Me) : Me, Be.rightOperand = "string" === typeof ee ? ve(ee) : ee, Pe.push(Be)
        }
        let Be = Pe[Pe.length - 1];
        return "string" === typeof Be && (Be = Be.replace(me, "defined($1)")), "string" === typeof Be ? ve(Be) : Be
      }(fe), Pe
    }

    function Ae(ee, Me, Pe, fe) {
      let Ee;
      for (; ae(ee, Pe, fe);) {
        Ee = ee.currentLine;
        const Ne = Ee.substring(0, 5).toLowerCase();
        if ("#else" === Ne) {
          const Pe = new Be;
          return Me.children.push(Pe), void ae(ee, Pe, fe)
        }
        if ("#elif" === Ne) {
          const ee = ne(Ee, 5);
          Me.children.push(ee), Pe = ee
        }
      }
    }

    function ae(ee, Me, Pe) {
      for (; ee.canRead;) {
        ee.lineIndex++;
        const fe = ee.currentLine;
        if (fe.indexOf("#") >= 0) {
          const Be = re.exec(fe);
          if (Be && Be.length) {
            switch (Be[0]) {
              case "#ifdef": {
                const Be = new Ee;
                Me.children.push(Be);
                const Ne = ne(fe, 6);
                Be.children.push(Ne), Ae(ee, Be, Ne, Pe);
                break
              }
              case "#else":
              case "#elif":
                return !0;
              case "#endif":
                return !1;
              case "#ifndef": {
                const Be = new Ee;
                Me.children.push(Be);
                const Ne = ne(fe, 7);
                Be.children.push(Ne), Ae(ee, Be, Ne, Pe);
                break
              }
              case "#if": {
                const Be = new Ee,
                  Ne = ne(fe, 3);
                Me.children.push(Be), Be.children.push(Ne), Ae(ee, Be, Ne, Pe);
                break
              }
            }
            continue
          }
        }
        const Ne = new Be;
        if (Ne.line = fe, Me.children.push(Ne), "#" === fe[0] && "d" === fe[1]) {
          const ee = fe.replace(";", "").split(" ");
          Ne.additionalDefineKey = ee[1], 3 === ee.length && (Ne.additionalDefineValue = ee[2])
        }
      }
      return !1
    }

    function oe(ee, Me, Pe, Ee) {
      const Ne = new Be,
        Qe = new fe;
      return Qe.lineIndex = -1, Qe.lines = ee.split("\n"), ae(Qe, Ne, Ee), Ne.process(Me, Pe, Ee)
    }

    function we(ee, Me) {
      const Pe = ee.defines,
        Be = {};
      for (const fe of Pe) {
        const ee = fe.replace("#define", "").replace(";", "").trim().split(" ");
        Be[ee[0]] = ee.length > 1 ? ee[1] : ""
      }
      return 0 === ee.processor?.shaderLanguage && (Be.GL_ES = "true"), Be.__VERSION__ = ee.version, Be[ee.platformName] = "true", (0, ie.g)(Be, Me?.isNDCHalfZRange, Me?.XEe, Me?.useExactSrgbConversions), Be
    }

    function Je(ee, Me, Pe) {
      let Be;
      for (Se.length = 0; null !== (Be = Oe.exec(ee));) Se.push(Be);
      let fe = [ee],
        Ee = !1;
      for (const Qe of Se) {
        let ee = Qe[1];
        if (-1 !== ee.indexOf("__decl__") && (ee = ee.replace(Re, ""), Me.supportsUniformBuffers && (ee = ee.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), ee += "Declaration"), !Me.includesShadersStore[ee]) {
          const Be = Me.shadersRepository + "ShadersInclude/" + ee + ".fx";
          return void Xe.loadFile(Be, (Be => {
            Me.includesShadersStore[ee] = Be, Je(fe.join(""), Me, Pe)
          }))
        } {
          let Pe = Me.includesShadersStore[ee];
          if (Qe[2]) {
            const ee = Qe[3].split(",");
            for (let Me = 0; Me < ee.length; Me += 2) {
              const Be = new RegExp(ee[Me], "g"),
                fe = ee[Me + 1];
              Pe = Pe.replace(Be, fe)
            }
          }
          if (Qe[4]) {
            const ee = Qe[5];
            if (-1 !== ee.indexOf("..")) {
              const Be = ee.split(".."),
                fe = parseInt(Be[0]);
              let Ee = parseInt(Be[1]),
                Ne = Pe.slice(0);
              Pe = "", isNaN(Ee) && (Ee = Me.indexParameters[Be[1]]);
              for (let ee = fe; ee < Ee; ee++) Me.supportsUniformBuffers || (Ne = Ne.replace(ue, ((ee, Me) => Me + "{X}"))), Pe += Ne.replace(Ze, ee.toString()) + "\n"
            } else Me.supportsUniformBuffers || (Pe = Pe.replace(ue, ((ee, Me) => Me + "{X}"))), Pe = Pe.replace(Ze, ee)
          }
          const Be = [];
          for (const ee of fe) {
            const Me = ee.split(Qe[0]);
            for (let ee = 0; ee < Me.length - 1; ee++) Be.push(Me[ee]), Be.push(Pe);
            Be.push(Me[Me.length - 1])
          }
          fe = Be, Ee = Ee || Pe.indexOf("#include<") >= 0 || Pe.indexOf("#include <") >= 0
        }
      }
      Se.length = 0;
      const Ne = fe.join("");
      Ee ? Je(Ne.toString(), Me, Pe) : Pe(Ne)
    }
    const Xe = {
      loadFile: (ee, Me, Pe, Be, fe, Ee) => {
        throw (0, ke.j)("FileTools")
      }
    }
  },
  42889: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      f: () => Ee,
      g: () => Qe,
      h: () => Ne,
      i: () => Fe
    });
    var Be = Pe(42895);
    const fe = {};

    function Ee(ee, Me) {
      return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (Me ? Me + "\n" : "") + ee
    }

    function Ne(ee, Me, Pe, Ee, Ne, Qe, Fe) {
      const ge = Fe || fe.loadFile;
      if (!ge) throw (0, Be.j)("FileTools");
      return ge(ee, Me, Pe, Ee, Ne, Qe)
    }

    function Qe(ee, Me, Pe, Be) {
      if (ee) return Me ? ee.IS_NDC_HALF_ZRANGE = "" : delete ee.IS_NDC_HALF_ZRANGE, Pe ? ee.USE_REVERSE_DEPTHBUFFER = "" : delete ee.USE_REVERSE_DEPTHBUFFER, void(Be ? ee.USE_EXACT_SRGB_CONVERSIONS = "" : delete ee.USE_EXACT_SRGB_CONVERSIONS);
      {
        let ee = "";
        return Me && (ee += "#define IS_NDC_HALF_ZRANGE"), Pe && (ee && (ee += "\n"), ee += "#define USE_REVERSE_DEPTHBUFFER"), Be && (ee && (ee += "\n"), ee += "#define USE_EXACT_SRGB_CONVERSIONS"), ee
      }
    }

    function Fe(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Be = arguments.length > 3 ? arguments[3] : void 0;
      switch (ee) {
        case 3: {
          const ee = new Int8Array(Me);
          return Be && ee.set(new Int8Array(Be)), ee
        }
        case 0: {
          const ee = new Uint8Array(Me);
          return Be && ee.set(new Uint8Array(Be)), ee
        }
        case 4: {
          const ee = "number" !== typeof Me ? new Int16Array(Me) : new Int16Array(Pe ? Me / 2 : Me);
          return Be && ee.set(new Int16Array(Be)), ee
        }
        case 5:
        case 8:
        case 9:
        case 10:
        case 2: {
          const ee = "number" !== typeof Me ? new Uint16Array(Me) : new Uint16Array(Pe ? Me / 2 : Me);
          return Be && ee.set(new Uint16Array(Be)), ee
        }
        case 6: {
          const ee = "number" !== typeof Me ? new Int32Array(Me) : new Int32Array(Pe ? Me / 4 : Me);
          return Be && ee.set(new Int32Array(Be)), ee
        }
        case 7:
        case 11:
        case 12:
        case 13:
        case 14:
        case 15: {
          const ee = "number" !== typeof Me ? new Uint32Array(Me) : new Uint32Array(Pe ? Me / 4 : Me);
          return Be && ee.set(new Uint32Array(Be)), ee
        }
        case 1: {
          const ee = "number" !== typeof Me ? new Float32Array(Me) : new Float32Array(Pe ? Me / 4 : Me);
          return Be && ee.set(new Float32Array(Be)), ee
        }
      }
      const fe = new Uint8Array(Me);
      return Be && fe.set(new Uint8Array(Be)), fe
    }
  },
  42895: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ge,
      f: () => Ue,
      g: () => Fe,
      j: () => fe
    });
    const Be = {};

    function fe(ee) {
      if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !Be[ee]) return Be[ee] = !0, `${ee} needs to be imported before as it contains a side-effect required by your code.`
    }
    const Ee = {};
    let Ne = !1,
      Qe = 0;

    function Fe(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Be = function() {
        if ((Pe || Ne) && 0 === Qe) {
          const Pe = `${ee}.${Me}`;
          Ee[Pe] || (Ee[Pe] = !0, console.warn(`[Babylon.js] ${Pe}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
        }
      };
      return Be.__isSideEffectStub = !0, Be
    }

    function ge(ee) {
      return !!ee && !ee.__isSideEffectStub
    }

    function Ue(ee, Me) {
      return {
        get() {},
        set(ee) {
          Object.defineProperty(this, Me, {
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
  42879: (ee, Me, Pe) => {
    function Be() {
      return "undefined" !== typeof window
    }

    function fe() {
      return "undefined" !== typeof navigator
    }

    function Ee() {
      return "undefined" !== typeof document
    }

    function Ne(ee) {
      let Me = "",
        Pe = ee.firstChild;
      for (; Pe;) 3 === Pe.nodeType && (Me += Pe.textContent), Pe = Pe.nextSibling;
      return Me
    }
    Pe.d(Me, {
      c: () => Ne,
      f: () => Ee,
      g: () => fe,
      i: () => Be
    })
  },
  43070: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be,
      h: () => fe,
      j: () => Ee
    });
    class Be extends Error {}
    Be._setPrototypeOf = Object.setPrototypeOf || ((ee, Me) => (ee.__proto__ = Me, ee));
    const fe = {
      MeshInvalidPositionsError: 0,
      UnsupportedTextureError: 1e3,
      GLTFLoaderUnexpectedMagicError: 2e3,
      SceneLoaderError: 3e3,
      LoadFileError: 4e3,
      RequestFileError: 4001,
      ReadFileError: 4002
    };
    class Ee extends Be {
      constructor(ee, Me, Pe) {
        super(ee), this.errorCode = Me, this.innerError = Pe, this.name = "RuntimeError", Be._setPrototypeOf(this, Ee.prototype)
      }
    }
  },
  43056: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => we,
      g: () => Ze,
      i: () => ne,
      j: () => ae,
      m: () => be,
      n: () => Ie,
      p: () => De,
      r: () => Ve,
      u: () => ve,
      x: () => Se
    });
    var Be = Pe(43062),
      fe = Pe(42879),
      Ee = Pe(39579);
    class Ne {}
    Ne.FilesToLoad = {};
    var Qe = Pe(43070),
      Fe = Pe(43072),
      ge = Pe(39574),
      Ue = Pe(42889),
      Ke = Pe(42900),
      ke = Pe(41287),
      ie = Pe(42909),
      de = Pe(43080);
    const me = new RegExp(/^data:([^,]+\/[^,]+)?;base64,/i);
    class Oe extends Qe.j {
      constructor(ee, Me) {
        super(ee, Qe.h.LoadFileError), this.name = "LoadFileError", Qe.d._setPrototypeOf(this, Oe.prototype), Me instanceof Be.b ? this.request = Me : this.file = Me
      }
    }
    class Re extends Qe.j {
      constructor(ee, Me) {
        super(ee, Qe.h.RequestFileError), this.request = Me, this.name = "RequestFileError", Qe.d._setPrototypeOf(this, Re.prototype)
      }
    }
    class ue extends Qe.j {
      constructor(ee, Me) {
        super(ee, Qe.h.ReadFileError), this.file = Me, this.name = "ReadFileError", Qe.d._setPrototypeOf(this, ue.prototype)
      }
    }
    const Ze = {
        DefaultRetryStrategy: class {
          static ExponentialBackoff() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
              Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
            return (Pe, Be, fe) => 0 !== Be.status || fe >= ee || -1 !== Pe.indexOf("file:") ? -1 : Math.pow(2, fe) * Me
          }
        }.ExponentialBackoff(),
        BaseUrl: "",
        CorsBehavior: "anonymous",
        PreprocessUrl: ee => ee,
        ScriptBaseUrl: "",
        ScriptPreprocessUrl: ee => ee,
        CleanUrl: ee => ee = ee.replace(/#/gm, "%23")
      },
      Se = (ee, Me) => {
        if ((!ee || 0 !== ee.indexOf("data:")) && Ze.CorsBehavior)
          if ("string" === typeof Ze.CorsBehavior || Ze.CorsBehavior instanceof String) Me.crossOrigin = Ze.CorsBehavior;
          else {
            const Pe = Ze.CorsBehavior(ee);
            Pe && (Me.crossOrigin = Pe)
          }
      },
      re = {
        getRequiredSize: null
      },
      Ie = function(ee, Me, Pe, fe) {
        let Ee, Qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
          Ue = arguments.length > 5 ? arguments[5] : void 0,
          Ke = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ge.c.LastCreatedEngine;
        if ("undefined" === typeof HTMLImageElement && !Ke?._features.forceBitmapOverHTMLImageElement) return Pe("LoadImage is only supported in web or BabylonNative environments."), null;
        if (Ke?._features.forceBitmapOverHTMLImageElement && "string" !== typeof ee && "undefined" !== typeof Blob) {
          let Be;
          if (ee instanceof Blob) Be = ee;
          else {
            const Me = ee instanceof ArrayBuffer ? ee : (0, de.k)(ee);
            Be = new Blob([Me], {
              type: Qe
            })
          }
          return Ke.createImageBitmap(Be, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...Ue
          }).then(Me).catch((Me => {
            Pe && Pe("Error while trying to load image: " + ee, Me)
          })), null
        }
        let ke = !1;
        if (ee instanceof ArrayBuffer || ArrayBuffer.isView(ee))
          if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
            let Me;
            Me = ee instanceof ArrayBuffer ? ee : (0, de.k)(ee), Ee = URL.createObjectURL(new Blob([Me], {
              type: Qe
            })), ke = !0
          } else Ee = `data:${Qe};base64,` + (0, Fe.k)(ee);
        else ee instanceof Blob ? (Ee = URL.createObjectURL(ee), ke = !0) : (Ee = Ze.CleanUrl(ee), Ee = Ze.PreprocessUrl(Ee));
        const ie = Me => {
          if (Pe) {
            const Be = Ee || ee.toString();
            Pe(`Error while trying to load image: ${0===Be.indexOf("http")||Be.length<=128?Be:Be.slice(0,128)+"..."}`, Me)
          }
        };
        if (Ke?._features.forceBitmapOverHTMLImageElement) return be(Ee, (Be => {
          Ke.createImageBitmap(new Blob([Be], {
            type: Qe
          }), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...Ue
          }).then((ee => {
            Me(ee), ke && URL.revokeObjectURL(Ee)
          })).catch((Me => {
            Pe && Pe("Error while trying to load image: " + ee, Me)
          }))
        }), void 0, fe || void 0, !0, ((ee, Me) => {
          ie(Me)
        })), null;
        const me = new Image;
        if (re.getRequiredSize) {
          const Me = re.getRequiredSize(ee);
          Me.width && (me.width = Me.width), Me.height && (me.height = Me.height)
        }
        Se(Ee, me);
        const Oe = [],
          Re = () => {
            for (const ee of Oe) ee.target.removeEventListener(ee.name, ee.handler);
            Oe.length = 0
          };
        Oe.push({
          target: me,
          name: "load",
          handler: () => {
            Re(), Me(me), ke && me.src && URL.revokeObjectURL(me.src)
          }
        }), Oe.push({
          target: me,
          name: "error",
          handler: ee => {
            Re(), ie(ee), ke && me.src && URL.revokeObjectURL(me.src)
          }
        }), Oe.push({
          target: document,
          name: "securitypolicyviolation",
          handler: ee => {
            if (ee.blockedURI !== me.src || "BK" === ee.disposition) return;
            Re();
            const Me = new Error(`CSP violation of policy ${ee.effectiveDirective} ${ee.blockedURI}. Current policy is ${ee.originalPolicy}`);
            ge.c.UseFallbackTexture = !1, ie(Me), ke && me.src && URL.revokeObjectURL(me.src), me.src = ""
          }
        }), (() => {
          for (const ee of Oe) ee.target.addEventListener(ee.name, ee.handler)
        })();
        const ue = "blob:" === Ee.substring(0, 5),
          Ie = "data:" === Ee.substring(0, 5),
          De = () => {
            ue || Ie || !Be.b.IsCustomRequestAvailable ? me.src = Ee : be(Ee, ((ee, Me, Pe) => {
              const Be = new Blob([ee], {
                  type: !Qe && Pe ? Pe : Qe
                }),
                fe = URL.createObjectURL(Be);
              ke = !0, me.src = fe
            }), void 0, fe || void 0, !0, ((ee, Me) => {
              ie(Me)
            }))
          },
          ve = () => {
            fe && fe.loadImage(Ee, me)
          };
        if (!ue && !Ie && fe && fe.enableTexturesOffline) fe.open(ve, De);
        else {
          if (-1 !== Ee.indexOf("file:")) {
            const ee = decodeURIComponent(Ee.substring(5).toLowerCase());
            if (Ne.FilesToLoad[ee] && "undefined" !== typeof URL) {
              try {
                let Me;
                try {
                  Me = URL.createObjectURL(Ne.FilesToLoad[ee])
                } catch (ne) {
                  Me = URL.createObjectURL(Ne.FilesToLoad[ee])
                }
                me.src = Me, ke = !0
              } catch (Ae) {
                me.src = ""
              }
              return me
            }
          }
          De()
        }
        return me
      },
      De = (ee, Me, Pe, Be, fe) => {
        const Ne = new FileReader,
          Qe = {
            onCompleteObservable: new Ee.d,
            abort: () => Ne.abort()
          };
        return Ne.onloadend = () => Qe.onCompleteObservable.notifyObservers(Qe), fe && (Ne.onerror = () => {
          fe(new ue(`Unable to read ${ee.name}`, ee))
        }), Ne.onload = ee => {
          Me(ee.target.result)
        }, Pe && (Ne.onprogress = Pe), Be ? Ne.readAsArrayBuffer(ee) : Ne.readAsText(ee), Qe
      },
      be = (ee, Me, Pe, Be, fe, Fe, ge) => {
        if (ee.name) return De(ee, Me, Pe, fe, Fe ? ee => {
          Fe(void 0, ee)
        } : void 0);
        const Ue = ee;
        if (-1 !== Ue.indexOf("file:")) {
          let ee = decodeURIComponent(Ue.substring(5).toLowerCase());
          0 === ee.indexOf("./") && (ee = ee.substring(2));
          const Be = Ne.FilesToLoad[ee];
          if (Be) return De(Be, Me, Pe, fe, Fe ? ee => Fe(void 0, new Oe(ee.message, ee.file)) : void 0)
        }
        const {
          match: Ke,
          type: de
        } = oe(Ue);
        if (Ke) {
          const ee = {
            onCompleteObservable: new Ee.d,
            abort: () => () => {}
          };
          try {
            const ee = fe ? we(Ue) : Je(Ue);
            Me(ee, void 0, de)
          } catch (Qe) {
            Fe ? Fe(void 0, Qe) : ke.d.Error(Qe.message || "Failed to parse the Data URL")
          }
          return ie.e.SetImmediate((() => {
            ee.onCompleteObservable.notifyObservers(ee)
          })), ee
        }
        return ve(Ue, ((ee, Pe) => {
          Me(ee, Pe?.responseURL, Pe?.getResponseHeader("content-type"))
        }), Pe, Be, fe, Fe ? ee => {
          Fe(ee.request, new Oe(ee.message, ee.request))
        } : void 0, ge)
      },
      ve = (ee, Me, Pe, Ne, Qe, Fe, Ue) => {
        null !== Ne && (Ne ?? (Ne = ge.c.LastCreatedScene?.offlineProvider)), ee = Ze.CleanUrl(ee), ee = Ze.PreprocessUrl(ee);
        const Ke = Ze.BaseUrl + ee;
        let ie = !1;
        const de = {
            onCompleteObservable: new Ee.d,
            abort: () => ie = !0
          },
          me = () => {
            let ee, Ee = new Be.b,
              Ne = null;
            const ge = () => {
              Ee && (Pe && Ee.removeEventListener("progress", Pe), ee && Ee.removeEventListener("readystatechange", ee), Ee.removeEventListener("loadend", me))
            };
            let me = () => {
              ge(), de.onCompleteObservable.notifyObservers(de), de.onCompleteObservable.clear(), Pe = void 0, ee = null, me = null, Fe = void 0, Ue = void 0, Me = void 0
            };
            de.abort = () => {
              ie = !0, me && me(), Ee && Ee.readyState !== (XMLHttpRequest.DONE || 4) && Ee.abort(), null !== Ne && (clearTimeout(Ne), Ne = null), Ee = null
            };
            const Oe = ee => {
                const Me = ee.message || "Unknown error";
                Fe && Ee ? Fe(new Re(Me, Ee)) : ke.d.Error(Me)
              },
              ue = ke => {
                if (Ee) {
                  if (Ee.open("GET", Ke), Ue) try {
                    Ue(Ee)
                  } catch (de) {
                    return void Oe(de)
                  }
                  Qe && (Ee.responseType = "arraybuffer"), Pe && Ee.addEventListener("progress", Pe), me && Ee.addEventListener("loadend", me), ee = () => {
                    if (!ie && Ee && Ee.readyState === (XMLHttpRequest.DONE || 4)) {
                      if (ee && Ee.removeEventListener("readystatechange", ee), Ee.status >= 200 && Ee.status < 300 || 0 === Ee.status && (!(0, fe.i)() || Ae())) {
                        const ee = Qe ? Ee.response : Ee.responseText;
                        if (null !== ee) {
                          try {
                            Me && Me(ee, Ee)
                          } catch (de) {
                            Oe(de)
                          }
                          return
                        }
                      }
                      const Pe = Ze.DefaultRetryStrategy;
                      if (Pe) {
                        const ee = Pe(Ke, Ee, ke);
                        if (-1 !== ee) return ge(), Ee = new Be.b, void(Ne = setTimeout((() => ue(ke + 1)), ee))
                      }
                      const Ue = new Re("Error status: " + Ee.status + " " + Ee.statusText + " - Unable to load " + Ke, Ee);
                      Fe && Fe(Ue)
                    }
                  }, Ee.addEventListener("readystatechange", ee), Ee.send()
                }
              };
            ue(0)
          };
        if (Ne && Ne.enableSceneOffline && !ee.startsWith("blob:")) {
          const Be = ee => {
              ee && ee.status > 400 ? Fe && Fe(ee) : me()
            },
            fe = () => {
              Ne && Ne.loadFile(Ze.BaseUrl + ee, (ee => {
                !ie && Me && Me(ee), de.onCompleteObservable.notifyObservers(de)
              }), Pe ? ee => {
                !ie && Pe && Pe(ee)
              } : void 0, Be, Qe)
            };
          Ne.open(fe, Be)
        } else me();
        return de
      },
      ne = ee => {
        const {
          match: Me,
          type: Pe
        } = oe(ee);
        if (Me) return Pe || void 0;
        const Be = ee.lastIndexOf(".");
        switch (ee.substring(Be + 1).toLowerCase()) {
          case "glb":
            return "model/gltf-binary";
          case "bin":
            return "application/octet-stream";
          case "bC":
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
      Ae = () => "undefined" !== typeof location && "file:" === location.protocol,
      ae = ee => me.test(ee),
      oe = ee => {
        const Me = me.exec(ee);
        if (null === Me || 0 === Me.length) return {
          match: !1,
          type: ""
        };
        return {
          match: !0,
          type: Me[0].replace("data:", "").replace(";base64,", "")
        }
      };

    function we(ee) {
      return (0, Fe.d)(ee.split(",")[1])
    }
    const Je = ee => (0, Fe.g)(ee.split(",")[1]);
    let Xe;
    const le = (ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge) => {
      Xe = {
        DecodeBase64UrlToBinary: ee,
        DecodeBase64UrlToString: Me,
        DefaultRetryStrategy: Pe.DefaultRetryStrategy,
        BaseUrl: Pe.BaseUrl,
        CorsBehavior: Pe.CorsBehavior,
        PreprocessUrl: Pe.PreprocessUrl,
        IsBase64DataUrl: Be,
        IsFileURL: fe,
        LoadFile: Ee,
        LoadImage: Ne,
        ReadFile: Qe,
        RequestFile: Fe,
        SetCorsBehavior: ge
      }, Object.defineProperty(Xe, "DefaultRetryStrategy", {
        get: function() {
          return Pe.DefaultRetryStrategy
        },
        set: function(ee) {
          Pe.DefaultRetryStrategy = ee
        }
      }), Object.defineProperty(Xe, "BaseUrl", {
        get: function() {
          return Pe.BaseUrl
        },
        set: function(ee) {
          Pe.BaseUrl = ee
        }
      }), Object.defineProperty(Xe, "PreprocessUrl", {
        get: function() {
          return Pe.PreprocessUrl
        },
        set: function(ee) {
          Pe.PreprocessUrl = ee
        }
      }), Object.defineProperty(Xe, "CorsBehavior", {
        get: function() {
          return Pe.CorsBehavior
        },
        set: function(ee) {
          Pe.CorsBehavior = ee
        }
      })
    };
    let Ge = !1;

    function Ve() {
      Ge || (Ge = !0, le(we, Je, Ze, ae, Ae, be, Ie, De, ve, Se), Ue.e.loadFile = be, Ue.e.loadImage = Ie, Ke.j.loadFile = be)
    }
  },
  43083: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Qe,
      g: () => Ee,
      h: () => Ne
    });
    let Be = null;

    function fe() {
      if (Be) return Be;
      const ee = new ArrayBuffer(4),
        Me = new Float32Array(ee),
        Pe = new Uint32Array(ee),
        fe = new Uint32Array(512),
        Ee = new Uint32Array(512);
      for (let Be = 0; Be < 256; ++Be) {
        const ee = Be - 127;
        ee < -24 ? (fe[Be] = 0, fe[256 | Be] = 32768, Ee[Be] = 24, Ee[256 | Be] = 24) : ee < -14 ? (fe[Be] = 1024 >> -ee - 14, fe[256 | Be] = 1024 >> -ee - 14 | 32768, Ee[Be] = -ee - 1, Ee[256 | Be] = -ee - 1) : ee <= 15 ? (fe[Be] = ee + 15 << 10, fe[256 | Be] = ee + 15 << 10 | 32768, Ee[Be] = 13, Ee[256 | Be] = 13) : ee < 128 ? (fe[Be] = 31744, fe[256 | Be] = 64512, Ee[Be] = 24, Ee[256 | Be] = 24) : (fe[Be] = 31744, fe[256 | Be] = 64512, Ee[Be] = 13, Ee[256 | Be] = 13)
      }
      const Ne = new Uint32Array(2048),
        Qe = new Uint32Array(64),
        Fe = new Uint32Array(64);
      for (let Be = 1; Be < 1024; ++Be) {
        let ee = Be << 13,
          Me = 0;
        for (; 0 === (8388608 & ee);) ee <<= 1, Me -= 8388608;
        ee &= -8388609, Me += 947912704, Ne[Be] = ee | Me
      }
      for (let Be = 1024; Be < 2048; ++Be) Ne[Be] = 939524096 + (Be - 1024 << 13);
      for (let Be = 1; Be < 31; ++Be) Qe[Be] = Be << 23;
      Qe[31] = 1199570944, Qe[32] = 2147483648;
      for (let Be = 33; Be < 63; ++Be) Qe[Be] = 2147483648 + (Be - 32 << 23);
      Qe[63] = 3347054592;
      for (let Be = 1; Be < 64; ++Be) 32 !== Be && (Fe[Be] = 1024);
      return Be = {
        floatView: Me,
        uint32View: Pe,
        baseTable: fe,
        shiftTable: Ee,
        mantissaTable: Ne,
        exponentTable: Qe,
        offsetTable: Fe
      }, Be
    }
    const Ee = 65504;

    function Ne(ee) {
      const Me = fe();
      Me.floatView[0] = ee;
      const Pe = Me.uint32View[0],
        Be = Pe >> 23 & 511;
      return Me.baseTable[Be] + ((8388607 & Pe) >> Me.shiftTable[Be])
    }

    function Qe(ee) {
      const Me = fe();
      return Me.uint32View[0] = Me.mantissaTable[Me.offsetTable[ee >> 10] + (1023 & ee)] + Me.exponentTable[ee >> 10], Me.floatView[0]
    }
  },
  43072: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee,
      g: () => fe,
      k: () => Be
    });
    const Be = ee => {
        const Me = ArrayBuffer.isView(ee) ? new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength) : new Uint8Array(ee);
        return "function" === typeof Me.toBase64 ? Me.toBase64() : function(ee) {
          const Me = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
          let Pe, Be, fe, Ee, Ne, Qe, Fe, ge = "",
            Ue = 0;
          for (; Ue < ee.length;) Pe = ee[Ue++], Be = Ue < ee.length ? ee[Ue++] : Number.NaN, fe = Ue < ee.length ? ee[Ue++] : Number.NaN, Ee = Pe >> 2, Ne = (3 & Pe) << 4 | Be >> 4, Qe = (15 & Be) << 2 | fe >> 6, Fe = 63 & fe, isNaN(Be) ? Qe = Fe = 64 : isNaN(fe) && (Fe = 64), ge += Me.charAt(Ee) + Me.charAt(Ne) + Me.charAt(Qe) + Me.charAt(Fe);
          return ge
        }(Me)
      },
      fe = ee => atob(ee),
      Ee = ee => "function" === typeof Uint8Array.fromBase64 ? Uint8Array.fromBase64(ee).buffer : function(ee) {
        const Me = fe(ee),
          Pe = Me.length,
          Be = new Uint8Array(new ArrayBuffer(Pe));
        for (let fe = 0; fe < Pe; fe++) Be[fe] = Me.charCodeAt(fe);
        return Be.buffer
      }(ee)
  },
  42909: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      i: () => Ne
    });
    let Be = [];
    class fe {
      static SetImmediate(ee) {
        0 === Be.length && setTimeout((() => {
          const ee = Be;
          Be = [];
          for (const Me of ee) Me()
        }), 1), Be.push(ee)
      }
    }

    function Ee(ee, Me, Pe) {
      try {
        if (ee()) return Me(), !0
      } catch (Be) {
        return Pe?.(Be), !0
      }
      return !1
    }
    const Ne = function(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
        fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
        Ne = arguments.length > 6 ? arguments[6] : void 0;
      if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && Ee(ee, Me, Pe)) return null;
      const Qe = setInterval((() => {
        Ee(ee, Me, Pe) ? clearInterval(Qe) : (fe -= Be, fe < 0 && (clearInterval(Qe), Pe?.(new Error("Operation timed out after maximum retries. " + (Ne || "")), !0)))
      }), Be);
      return () => clearInterval(Qe)
    }
  },
  43062: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Be
    });
    class Be {
      constructor() {
        this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
      }
      static get IsCustomRequestAvailable() {
        return Object.keys(Be.CustomRequestHeaders).length > 0 || Be.CustomRequestModifiers.length > 0
      }
      static _CleanUrl(ee) {
        return ee = (ee = ee.replace("file:http:", "http:")).replace("file:https:", "https:")
      }
      static _ShouldSkipRequestModifications(ee) {
        return Be.SkipRequestModificationForBabylonCDN && (ee.includes("preview.babylonjs.com") || ee.includes("cdn.babylonjs.com"))
      }
      static _CollectCustomizations(ee) {
        const Me = {
          ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
        };
        if (Be._ShouldSkipRequestModifications(ee)) return {
          url: ee,
          headers: Me
        };
        for (const fe in Be.CustomRequestHeaders) {
          const ee = Be.CustomRequestHeaders[fe];
          ee && (Me[fe] = ee)
        }
        const Pe = {
          setRequestHeader: (ee, Pe) => {
            Me[ee] = Pe
          }
        };
        for (const fe of Be.CustomRequestModifiers) {
          if (Be._ShouldSkipRequestModifications(ee)) break;
          const Me = fe(Pe, ee);
          "string" === typeof Me && (ee = Me)
        }
        return {
          url: ee,
          headers: Me
        }
      }
      static async FetchAsync(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Pe = Me.method ?? "GET";
        if ("undefined" !== typeof fetch) {
          const {
            url: fe,
            headers: Ee
          } = Be._CollectCustomizations(Be._CleanUrl(ee), Me.headers ?? {});
          return await fetch(fe, {
            method: Pe,
            headers: Ee,
            body: Me.body ?? void 0
          })
        }
        return await new Promise(((fe, Ee) => {
          const Ne = new Be;
          Ne.responseType = "arraybuffer", Ne.addEventListener("readystatechange", (() => {
            if (4 === Ne.readyState)
              if (Ne.status >= 200 && Ne.status < 300) {
                const ee = "undefined" !== typeof Headers ? new Headers : void 0,
                  Me = Ne.getResponseHeader("Content-Type");
                Me && ee && ee.set("Content-Type", Me), "undefined" !== typeof Response ? fe(new Response(Ne.response, {
                  status: Ne.status,
                  statusText: Ne.statusText,
                  headers: ee
                })) : fe({
                  ok: !0,
                  status: Ne.status,
                  statusText: Ne.statusText,
                  headers: {
                    get: ee => Ne.getResponseHeader(ee)
                  },
                  arrayBuffer: async () => await Promise.resolve(Ne.response)
                })
              } else Ee(new Error(`HTTP ${Ne.status} loading '${Ne.requestURL}': ${Ne.statusText}`))
          })), Ne.open(Pe, ee, Me.headers), Ne.send(Me.body ?? null)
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
      addEventListener(ee, Me, Pe) {
        this._xhr.addEventListener(ee, Me, Pe)
      }
      removeEventListener(ee, Me, Pe) {
        this._xhr.removeEventListener(ee, Me, Pe)
      }
      abort() {
        this._xhr.abort()
      }
      send(ee) {
        this._xhr.send(ee)
      }
      open(ee, Me, Pe) {
        const {
          url: fe,
          headers: Ee
        } = Be._CollectCustomizations(Me, Pe);
        this._requestURL = Be._CleanUrl(fe), this._xhr.open(ee, this._requestURL, !0);
        for (const Be in Ee) this._xhr.setRequestHeader(Be, Ee[Be])
      }
      setRequestHeader(ee, Me) {
        this._xhr.setRequestHeader(ee, Me)
      }
      getResponseHeader(ee) {
        return this._xhr.getResponseHeader(ee)
      }
    }
    Be.CustomRequestHeaders = {}, Be.CustomRequestModifiers = new Array, Be.SkipRequestModificationForBabylonCDN = !0
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);