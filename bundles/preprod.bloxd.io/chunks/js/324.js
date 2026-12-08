export const id = 324;
export const ids = [324];
export const modules = {
  44616: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => jP,
      i: () => gP,
      m: () => lP,
      p: () => vP,
      q: () => wP,
      t: () => GP,
      u: () => IP
    });
    var AP = RP(42702),
      fP = RP(44618);

    function sP(PP, JP, RP, AP) {
      switch (JP) {
        case 5120: {
          let JP = PP.getInt8(RP);
          return AP && (JP = Math.max(JP / 127, -1)), JP
        }
        case 5121: {
          let JP = PP.getUint8(RP);
          return AP && (JP /= 255), JP
        }
        case 5122: {
          let JP = PP.getInt16(RP, !0);
          return AP && (JP = Math.max(JP / 32767, -1)), JP
        }
        case 5123: {
          let JP = PP.getUint16(RP, !0);
          return AP && (JP /= 65535), JP
        }
        case 5131:
          return (0, fP.b)(PP.getUint16(RP, !0));
        case 5124:
          return PP.getInt32(RP, !0);
        case 5125:
          return PP.getUint32(RP, !0);
        case 5126:
          return PP.getFloat32(RP, !0);
        default:
          throw new Error(`Invalid component type ${JP}`)
      }
    }

    function SP(PP, JP, RP, AP, sP) {
      switch (JP) {
        case 5120:
          AP && (sP = Math.round(127 * sP)), PP.setInt8(RP, sP);
          break;
        case 5121:
          AP && (sP = Math.round(255 * sP)), PP.setUint8(RP, sP);
          break;
        case 5122:
          AP && (sP = Math.round(32767 * sP)), PP.setInt16(RP, sP, !0);
          break;
        case 5123:
          AP && (sP = Math.round(65535 * sP)), PP.setUint16(RP, sP, !0);
          break;
        case 5131:
          PP.setUint16(RP, (0, fP.i)(sP), !0);
          break;
        case 5124:
          PP.setInt32(RP, sP, !0);
          break;
        case 5125:
          PP.setUint32(RP, sP, !0);
          break;
        case 5126:
          PP.setFloat32(RP, sP, !0);
          break;
        default:
          throw new Error(`Invalid component type ${JP}`)
      }
    }

    function GP(PP) {
      switch (PP) {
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
          throw new Error(`Invalid type '${PP}'`)
      }
    }

    function lP(PP, JP, RP, AP, fP, lP, wP, IP) {
      const gP = new Array(AP),
        jP = new Array(AP);
      if (PP instanceof Array) {
        let fP = JP / 4;
        const sP = RP / 4;
        for (let JP = 0; JP < lP; JP += AP) {
          for (let JP = 0; JP < AP; JP++) gP[JP] = jP[JP] = PP[fP + JP];
          IP(jP, JP);
          for (let JP = 0; JP < AP; JP++) gP[JP] !== jP[JP] && (PP[fP + JP] = jP[JP]);
          fP += sP
        }
      } else {
        const vP = ArrayBuffer.isView(PP) ? new DataView(PP.buffer, PP.byteOffset, PP.byteLength) : new DataView(PP),
          yP = GP(fP);
        for (let PP = 0; PP < lP; PP += AP) {
          for (let PP = 0, RP = JP; PP < AP; PP++, RP += yP) gP[PP] = jP[PP] = sP(vP, fP, RP, wP);
          IP(jP, PP);
          for (let PP = 0, RP = JP; PP < AP; PP++, RP += yP) gP[PP] !== jP[PP] && SP(vP, fP, RP, wP, jP[PP]);
          JP += RP
        }
      }
    }

    function wP(PP, JP, RP, fP, sP, SP, wP, IP) {
      const gP = JP * GP(RP),
        jP = wP * JP;
      if (5126 !== RP || sP !== gP) {
        const AP = new Float32Array(jP);
        return lP(PP, fP, sP, JP, RP, jP, SP, ((PP, RP) => {
          for (let fP = 0; fP < JP; fP++) AP[RP + fP] = PP[fP]
        })), AP
      }
      if (!(PP instanceof Array || PP instanceof Float32Array) || 0 !== fP || PP.length !== jP) {
        if (PP instanceof Array) {
          const JP = fP / 4;
          return PP.slice(JP, JP + jP)
        }
        if (ArrayBuffer.isView(PP)) {
          const JP = PP.byteOffset + fP;
          return 0 !== (3 & JP) && (AP.e.Warn("Float array must be aligned to 4-bytes border"), IP = !0), IP ? new Float32Array(PP.buffer.slice(JP, JP + jP * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(PP.buffer, JP, jP)
        }
        return new Float32Array(PP, fP, jP)
      }
      return IP ? PP.slice() : PP
    }

    function IP(PP, JP, RP, fP, sP, SP, wP) {
      const IP = GP(RP),
        gP = function(PP) {
          switch (PP) {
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
              throw new Error(`Invalid component type '${PP}'`)
          }
        }(RP),
        jP = SP * JP;
      if (Array.isArray(PP)) {
        if (0 !== (3 & fP) || 0 !== (3 & sP)) throw new Error("byteOffset and byteStride must be a multiple of 4 for number[] data.");
        const AP = fP / 4,
          GP = sP / 4;
        if (AP + (SP - 1) * GP + JP > PP.length) throw new Error("Last accessed index is out of bounds.");
        if (GP < JP) throw new Error("Data stride cannot be smaller than the component size.");
        if (GP !== JP) {
          const AP = new gP(jP);
          return lP(PP, fP, sP, JP, RP, jP, !1, ((PP, RP) => {
            for (let fP = 0; fP < JP; fP++) AP[RP + fP] = PP[fP]
          })), AP
        }
        return new gP(PP.slice(AP, AP + jP))
      }
      let vP, yP = fP;
      ArrayBuffer.isView(PP) ? (vP = PP.buffer, yP += PP.byteOffset) : vP = PP;
      if (yP + (SP - 1) * sP + JP * IP > vP.byteLength) throw new Error("Last accessed byte is out of bounds.");
      const zP = JP * IP;
      if (sP < zP) throw new Error("Byte stride cannot be smaller than the component's byte size.");
      if (sP !== zP) {
        const PP = new gP(jP),
          RP = new Uint8Array(vP, yP),
          AP = new Uint8Array(PP.buffer),
          fP = JP * IP;
        for (let JP = 0, GP = 0, lP = 0; JP < SP; JP++, GP += sP, lP += fP) AP.set(RP.subarray(GP, GP + fP), lP);
        return PP
      }
      return 1 !== IP && 0 !== (yP & IP - 1) && (AP.e.Warn("Array must be aligned to border of element size. Data will be copied."), wP = !0), wP ? new gP(vP.slice(yP, yP + jP * IP)) : new gP(vP, yP, jP)
    }

    function gP(PP, JP, RP, fP, sP, SP, wP, IP) {
      const gP = JP * GP(RP),
        jP = wP * JP;
      if (IP.length !== jP) throw new Error("Output length is not valid");
      if (5126 === RP && sP === gP)
        if (PP instanceof Array) {
          const JP = fP / 4;
          IP.set(PP, JP)
        } else if (ArrayBuffer.isView(PP)) {
        const JP = PP.byteOffset + fP;
        if (0 !== (3 & JP)) return AP.e.Warn("Float array must be aligned to 4-bytes border"), void IP.set(new Float32Array(PP.buffer.slice(JP, JP + jP * Float32Array.BYTES_PER_ELEMENT)));
        const RP = new Float32Array(PP.buffer, JP, jP);
        IP.set(RP)
      } else {
        const JP = new Float32Array(PP, fP, jP);
        IP.set(JP)
      } else lP(PP, fP, sP, JP, RP, jP, SP, ((PP, RP) => {
        for (let AP = 0; AP < JP; AP++) IP[RP + AP] = PP[AP]
      }))
    }

    function jP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Array.isArray(PP)) {
        for (let fP = 0; fP < JP; fP++)
          if (PP[RP + fP] - AP > 65535) return !0;
        return !1
      }
      return 4 === PP.BYTES_PER_ELEMENT
    }

    function vP(PP) {
      const JP = PP.buffer;
      if (JP instanceof ArrayBuffer) return PP;
      const RP = new ArrayBuffer(PP.byteLength);
      return new Uint8Array(RP).set(new Uint8Array(JP, PP.byteOffset, PP.byteLength)), RP
    }
  },
  44439: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => hP,
      f: () => DP,
      k: () => TP,
      g: () => rP,
      l: () => XP
    });
    class AP {
      constructor() {
        this.children = []
      }
      isValid(PP) {
        return !0
      }
      process(PP, JP, RP) {
        let AP = "";
        if (this.line) {
          let RP = this.line;
          const fP = JP.processor;
          if (fP) {
            fP.lineProcessor && (RP = fP.lineProcessor(RP, JP.isFragment, JP.processingContext));
            const AP = JP.processor?.attributeKeywordName ?? "attribute",
              sP = JP.isFragment && JP.processor?.varyingFragmentKeywordName ? JP.processor?.varyingFragmentKeywordName : !JP.isFragment && JP.processor?.varyingVertexKeywordName ? JP.processor?.varyingVertexKeywordName : "varying";
            if (!JP.isFragment && fP.attributeProcessor && this.line.startsWith(AP)) RP = fP.attributeProcessor(this.line, PP, JP.processingContext);
            else if (fP.varyingProcessor && (fP.varyingCheck?.(this.line, JP.isFragment) || !fP.varyingCheck && this.line.startsWith(sP))) RP = fP.varyingProcessor(this.line, JP.isFragment, PP, JP.processingContext);
            else if (fP.uniformProcessor && fP.uniformRegexp && fP.uniformRegexp.test(this.line)) JP.lookForClosingBracketForUniformBuffer || (RP = fP.uniformProcessor(this.line, JP.isFragment, PP, JP.processingContext));
            else if (fP.uniformBufferProcessor && fP.uniformBufferRegexp && fP.uniformBufferRegexp.test(this.line)) JP.lookForClosingBracketForUniformBuffer || (RP = fP.uniformBufferProcessor(this.line, JP.isFragment, JP.processingContext), JP.lookForClosingBracketForUniformBuffer = !0);
            else if (fP.textureProcessor && fP.textureRegexp && fP.textureRegexp.test(this.line)) RP = fP.textureProcessor(this.line, JP.isFragment, PP, JP.processingContext);
            else if ((fP.uniformProcessor || fP.uniformBufferProcessor) && this.line.startsWith("uniform") && !JP.lookForClosingBracketForUniformBuffer) {
              /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? fP.uniformProcessor && (RP = fP.uniformProcessor(this.line, JP.isFragment, PP, JP.processingContext)) : fP.uniformBufferProcessor && (RP = fP.uniformBufferProcessor(this.line, JP.isFragment, JP.processingContext), JP.lookForClosingBracketForUniformBuffer = !0)
            }
            JP.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (JP.lookForClosingBracketForUniformBuffer = !1, fP.endOfUniformBufferProcessor && (RP = fP.endOfUniformBufferProcessor(this.line, JP.isFragment, JP.processingContext)))
          }
          AP += RP + "\n"
        }
        for (const fP of this.children) AP += fP.process(PP, JP, RP);
        return this.additionalDefineKey && (PP[this.additionalDefineKey] = this.additionalDefineValue || "true", RP[this.additionalDefineKey] = PP[this.additionalDefineKey]), AP
      }
    }
    class fP {
      constructor() {
        this._lines = []
      }
      get currentLine() {
        return this._lines[this.lineIndex]
      }
      get canRead() {
        return this.lineIndex < this._lines.length - 1
      }
      set lines(PP) {
        this._lines.length = 0;
        for (const JP of PP) {
          if (!JP || "\r" === JP) continue;
          if ("#" === JP[0]) {
            this._lines.push(JP);
            continue
          }
          const PP = JP.trim();
          if (!PP) continue;
          if (PP.startsWith("//")) {
            this._lines.push(JP);
            continue
          }
          const RP = PP.indexOf(";");
          if (-1 === RP) this._lines.push(PP);
          else if (RP === PP.length - 1) PP.length > 1 && this._lines.push(PP);
          else {
            const PP = JP.split(";");
            for (let JP = 0; JP < PP.length; JP++) {
              let RP = PP[JP];
              RP && (RP = RP.trim(), RP && this._lines.push(RP + (JP !== PP.length - 1 ? ";" : "")))
            }
          }
        }
      }
    }
    class sP extends AP {
      process(PP, JP, RP) {
        for (let AP = 0; AP < this.children.length; AP++) {
          const fP = this.children[AP];
          if (fP.isValid(PP)) return fP.process(PP, JP, RP)
        }
        return ""
      }
    }
    class SP extends AP {
      isValid(PP) {
        return this.testExpression.isTrue(PP)
      }
    }
    class GP {
      isTrue(PP) {
        return !0
      }
      static postfixToInfix(PP) {
        const JP = [];
        for (const RP of PP)
          if (void 0 === GP._OperatorPriority[RP]) JP.push(RP);
          else {
            const PP = JP[JP.length - 1],
              AP = JP[JP.length - 2];
            JP.length -= 2, JP.push(`(${AP}${RP}${PP})`)
          } return JP[JP.length - 1]
      }
      static infixToPostfix(PP) {
        const JP = GP._InfixToPostfixCache.get(PP);
        if (JP) return JP.accessTime = Date.now(), JP.result;
        if (!PP.includes("&&") && !PP.includes("||") && !PP.includes(")") && !PP.includes("(")) return [PP];
        const RP = [];
        let AP = -1;
        const fP = () => {
            IP = IP.trim(), "" !== IP && (RP.push(IP), IP = "")
          },
          sP = PP => {
            AP < GP._Stack.length - 1 && (GP._Stack[++AP] = PP)
          },
          SP = () => GP._Stack[AP],
          lP = () => -1 === AP ? "!!INVALID EXPRESSION!!" : GP._Stack[AP--];
        let wP = 0,
          IP = "";
        for (; wP < PP.length;) {
          const JP = PP.charAt(wP),
            gP = wP < PP.length - 1 ? PP.substring(wP, 2 + wP) : "";
          if ("(" === JP) IP = "", sP(JP);
          else if (")" === JP) {
            for (fP(); - 1 !== AP && "(" !== SP();) RP.push(lP());
            lP()
          } else if (GP._OperatorPriority[gP] > 1) {
            for (fP(); - 1 !== AP && GP._OperatorPriority[SP()] >= GP._OperatorPriority[gP];) RP.push(lP());
            sP(gP), wP++
          } else IP += JP;
          wP++
        }
        for (fP(); - 1 !== AP;) "(" === SP() ? lP() : RP.push(lP());
        return GP._InfixToPostfixCache.size >= GP.InfixToPostfixCacheLimitSize && GP.ClearCache(), GP._InfixToPostfixCache.set(PP, {
          result: RP,
          accessTime: Date.now()
        }), RP
      }
      static ClearCache() {
        const PP = Array.from(GP._InfixToPostfixCache.entries()).sort(((PP, JP) => PP[1].accessTime - JP[1].accessTime));
        for (let JP = 0; JP < GP.InfixToPostfixCacheCleanupSize; JP++) GP._InfixToPostfixCache.delete(PP[JP][0])
      }
    }
    GP.InfixToPostfixCacheLimitSize = 5e4, GP.InfixToPostfixCacheCleanupSize = 25e3, GP._InfixToPostfixCache = new Map, GP._OperatorPriority = {
      ")": 0,
      "(": 1,
      "||": 2,
      "&&": 3
    }, GP._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
    class lP extends GP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super(), this.define = PP, this.not = JP
      }
      isTrue(PP) {
        let JP = void 0 !== PP[this.define];
        return this.not && (JP = !JP), JP
      }
    }
    class wP extends GP {
      isTrue(PP) {
        return this.leftOperand.isTrue(PP) || this.rightOperand.isTrue(PP)
      }
    }
    class IP extends GP {
      isTrue(PP) {
        return this.leftOperand.isTrue(PP) && this.rightOperand.isTrue(PP)
      }
    }
    class gP extends GP {
      constructor(PP, JP, RP) {
        super(), this.define = PP, this.operand = JP, this.testValue = RP
      }
      toString() {
        return `${this.define} ${this.operand} ${this.testValue}`
      }
      isTrue(PP) {
        let JP = !1;
        const RP = parseInt(void 0 != PP[this.define] ? PP[this.define] : this.define),
          AP = parseInt(void 0 != PP[this.testValue] ? PP[this.testValue] : this.testValue);
        if (isNaN(RP) || isNaN(AP)) return !1;
        switch (this.operand) {
          case ">":
            JP = RP > AP;
            break;
          case "<":
            JP = RP < AP;
            break;
          case "<=":
            JP = RP <= AP;
            break;
          case ">=":
            JP = RP >= AP;
            break;
          case "==":
            JP = RP === AP;
            break;
          case "!=":
            JP = RP !== AP
        }
        return JP
      }
    }
    var jP = RP(44430),
      vP = RP(44422);
    const yP = /defined\s*?\((.+?)\)/g,
      zP = /defined\s*?\[(.+?)\]/g,
      pP = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
      xP = /__decl__/,
      LP = /light\{X\}.(\w*)/g,
      HP = /\{X\}/g,
      ZP = [],
      nP = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;

    function DP(PP) {
      PP.processor && PP.processor.initializeShaders && PP.processor.initializeShaders(PP.processingContext)
    }

    function TP(PP, JP, RP, AP) {
      JP.processor?.preProcessShaderCode && (PP = JP.processor.preProcessShaderCode(PP, JP.isFragment)), rP(PP, JP, (PP => {
        JP.processCodeAfterIncludes && (PP = JP.processCodeAfterIncludes(JP.isFragment ? "fragment" : "vertex", PP, JP.defines));
        const fP = function(PP, JP, RP) {
          let AP = function(PP, JP) {
            if (JP.processor?.noPrecision) return PP;
            const RP = JP.shouldUseHighPrecisionShader; - 1 === PP.indexOf("precision highp float") ? PP = RP ? "precision highp float;\n" + PP : "precision mediump float;\n" + PP : RP || (PP = PP.replace("precision highp float", "precision mediump float"));
            return PP
          }(PP, JP);
          if (!JP.processor) return AP;
          if (0 === JP.processor.shaderLanguage && -1 !== AP.indexOf("#version 3") && (AP = AP.replace("#version 300 es", ""), !JP.processor.parseGLES3)) return AP;
          const fP = JP.defines,
            sP = OP(JP, RP);
          JP.processor.preProcessor && (AP = JP.processor.preProcessor(AP, fP, sP, JP.isFragment, JP.processingContext));
          const SP = {};
          AP = mP(AP, sP, JP, SP), JP.processor.postProcessor && (AP = JP.processor.postProcessor(AP, fP, JP.isFragment, JP.processingContext, RP ? {
            drawBuffersExtensionDisabled: !RP.getCaps().drawBuffersExtension
          } : {}, sP, SP));
          RP?._features.needShaderCodeInlining && (AP = RP.inlineShaderCode(AP));
          return AP
        }(PP, JP, AP);
        RP(fP, PP)
      }))
    }

    function hP(PP, JP, RP) {
      return RP.processor && RP.processor.finalizeShaders ? RP.processor.finalizeShaders(PP, JP, RP.processingContext) : {
        vertexCode: PP,
        fragmentCode: JP
      }
    }

    function aP(PP) {
      const JP = /defined\((.+)\)/.exec(PP);
      if (JP && JP.length) return new lP(JP[1].trim(), "!" === PP[0]);
      const RP = ["==", "!=", ">=", "<=", "<", ">"];
      let AP = "",
        fP = 0;
      for (AP of RP)
        if (fP = PP.indexOf(AP), fP > -1) break;
      if (-1 === fP) return new lP(PP);
      const sP = PP.substring(0, fP).trim(),
        SP = PP.substring(fP + AP.length).trim();
      return new gP(sP, AP, SP)
    }

    function YP(PP, JP) {
      const RP = new SP,
        AP = PP.substring(0, JP);
      let fP = PP.substring(JP);
      return fP = fP.substring(0, (fP.indexOf("//") + 1 || fP.length + 1) - 1).trim(), RP.testExpression = "#ifdef" === AP ? new lP(fP) : "#ifndef" === AP ? new lP(fP, !0) : function(PP) {
        PP = PP.replace(yP, "defined[$1]");
        const JP = GP.infixToPostfix(PP),
          RP = [];
        for (const fP of JP)
          if ("||" !== fP && "&&" !== fP) RP.push(fP);
          else if (RP.length >= 2) {
          let PP = RP[RP.length - 1],
            JP = RP[RP.length - 2];
          RP.length -= 2;
          const AP = "&&" == fP ? new IP : new wP;
          "string" === typeof PP && (PP = PP.replace(zP, "defined($1)")), "string" === typeof JP && (JP = JP.replace(zP, "defined($1)")), AP.leftOperand = "string" === typeof JP ? aP(JP) : JP, AP.rightOperand = "string" === typeof PP ? aP(PP) : PP, RP.push(AP)
        }
        let AP = RP[RP.length - 1];
        return "string" === typeof AP && (AP = AP.replace(zP, "defined($1)")), "string" === typeof AP ? aP(AP) : AP
      }(fP), RP
    }

    function iP(PP, JP, RP, fP) {
      let sP;
      for (; WP(PP, RP, fP);) {
        sP = PP.currentLine;
        const SP = sP.substring(0, 5).toLowerCase();
        if ("#else" === SP) {
          const RP = new AP;
          return JP.children.push(RP), void WP(PP, RP, fP)
        }
        if ("#elif" === SP) {
          const PP = YP(sP, 5);
          JP.children.push(PP), RP = PP
        }
      }
    }

    function WP(PP, JP, RP) {
      for (; PP.canRead;) {
        PP.lineIndex++;
        const fP = PP.currentLine;
        if (fP.indexOf("#") >= 0) {
          const AP = nP.exec(fP);
          if (AP && AP.length) {
            switch (AP[0]) {
              case "#ifdef": {
                const AP = new sP;
                JP.children.push(AP);
                const SP = YP(fP, 6);
                AP.children.push(SP), iP(PP, AP, SP, RP);
                break
              }
              case "#else":
              case "#elif":
                return !0;
              case "#endif":
                return !1;
              case "#ifndef": {
                const AP = new sP;
                JP.children.push(AP);
                const SP = YP(fP, 7);
                AP.children.push(SP), iP(PP, AP, SP, RP);
                break
              }
              case "#if": {
                const AP = new sP,
                  SP = YP(fP, 3);
                JP.children.push(AP), AP.children.push(SP), iP(PP, AP, SP, RP);
                break
              }
            }
            continue
          }
        }
        const SP = new AP;
        if (SP.line = fP, JP.children.push(SP), "#" === fP[0] && "d" === fP[1]) {
          const PP = fP.replace(";", "").split(" ");
          SP.additionalDefineKey = PP[1], 3 === PP.length && (SP.additionalDefineValue = PP[2])
        }
      }
      return !1
    }

    function mP(PP, JP, RP, sP) {
      const SP = new AP,
        GP = new fP;
      return GP.lineIndex = -1, GP.lines = PP.split("\n"), WP(GP, SP, sP), SP.process(JP, RP, sP)
    }

    function OP(PP, JP) {
      const RP = PP.defines,
        AP = {};
      for (const fP of RP) {
        const PP = fP.replace("#define", "").replace(";", "").trim().split(" ");
        AP[PP[0]] = PP.length > 1 ? PP[1] : ""
      }
      return 0 === PP.processor?.shaderLanguage && (AP.GL_ES = "true"), AP.__VERSION__ = PP.version, AP[PP.platformName] = "true", (0, vP.l)(AP, JP?.isNDCHalfZRange, JP?.RGP, JP?.useExactSrgbConversions), AP
    }

    function rP(PP, JP, RP) {
      let AP;
      for (ZP.length = 0; null !== (AP = pP.exec(PP));) ZP.push(AP);
      let fP = [PP],
        sP = !1;
      for (const GP of ZP) {
        let PP = GP[1];
        if (-1 !== PP.indexOf("__decl__") && (PP = PP.replace(xP, ""), JP.supportsUniformBuffers && (PP = PP.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), PP += "Declaration"), !JP.includesShadersStore[PP]) {
          const AP = JP.shadersRepository + "ShadersInclude/" + PP + ".fx";
          return void XP.loadFile(AP, (AP => {
            JP.includesShadersStore[PP] = AP, rP(fP.join(""), JP, RP)
          }))
        } {
          let RP = JP.includesShadersStore[PP];
          if (GP[2]) {
            const PP = GP[3].split(",");
            for (let JP = 0; JP < PP.length; JP += 2) {
              const AP = new RegExp(PP[JP], "g"),
                fP = PP[JP + 1];
              RP = RP.replace(AP, fP)
            }
          }
          if (GP[4]) {
            const PP = GP[5];
            if (-1 !== PP.indexOf("..")) {
              const AP = PP.split(".."),
                fP = parseInt(AP[0]);
              let sP = parseInt(AP[1]),
                SP = RP.slice(0);
              RP = "", isNaN(sP) && (sP = JP.indexParameters[AP[1]]);
              for (let PP = fP; PP < sP; PP++) JP.supportsUniformBuffers || (SP = SP.replace(LP, ((PP, JP) => JP + "{X}"))), RP += SP.replace(HP, PP.toString()) + "\n"
            } else JP.supportsUniformBuffers || (RP = RP.replace(LP, ((PP, JP) => JP + "{X}"))), RP = RP.replace(HP, PP)
          }
          const AP = [];
          for (const PP of fP) {
            const JP = PP.split(GP[0]);
            for (let PP = 0; PP < JP.length - 1; PP++) AP.push(JP[PP]), AP.push(RP);
            AP.push(JP[JP.length - 1])
          }
          fP = AP, sP = sP || RP.indexOf("#include<") >= 0 || RP.indexOf("#include <") >= 0
        }
      }
      ZP.length = 0;
      const SP = fP.join("");
      sP ? rP(SP.toString(), JP, RP) : RP(SP)
    }
    const XP = {
      loadFile: (PP, JP, RP, AP, fP, sP) => {
        throw (0, jP.m)("FileTools")
      }
    }
  },
  44422: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP,
      h: () => sP,
      l: () => GP,
      m: () => SP,
      n: () => lP
    });
    var AP = RP(44430);
    const fP = {};

    function sP(PP, JP) {
      return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (JP ? JP + "\n" : "") + PP
    }

    function SP(PP, JP, RP, sP, SP, GP, lP) {
      const wP = lP || fP.loadFile;
      if (!wP) throw (0, AP.m)("FileTools");
      return wP(PP, JP, RP, sP, SP, GP)
    }

    function GP(PP, JP, RP, AP) {
      if (PP) return JP ? PP.IS_NDC_HALF_ZRANGE = "" : delete PP.IS_NDC_HALF_ZRANGE, RP ? PP.USE_REVERSE_DEPTHBUFFER = "" : delete PP.USE_REVERSE_DEPTHBUFFER, void(AP ? PP.USE_EXACT_SRGB_CONVERSIONS = "" : delete PP.USE_EXACT_SRGB_CONVERSIONS);
      {
        let PP = "";
        return JP && (PP += "#define IS_NDC_HALF_ZRANGE"), RP && (PP && (PP += "\n"), PP += "#define USE_REVERSE_DEPTHBUFFER"), AP && (PP && (PP += "\n"), PP += "#define USE_EXACT_SRGB_CONVERSIONS"), PP
      }
    }

    function lP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        AP = arguments.length > 3 ? arguments[3] : void 0;
      switch (PP) {
        case 3: {
          const PP = new Int8Array(JP);
          return AP && PP.set(new Int8Array(AP)), PP
        }
        case 0: {
          const PP = new Uint8Array(JP);
          return AP && PP.set(new Uint8Array(AP)), PP
        }
        case 4: {
          const PP = "number" !== typeof JP ? new Int16Array(JP) : new Int16Array(RP ? JP / 2 : JP);
          return AP && PP.set(new Int16Array(AP)), PP
        }
        case 5:
        case 8:
        case 9:
        case 10:
        case 2: {
          const PP = "number" !== typeof JP ? new Uint16Array(JP) : new Uint16Array(RP ? JP / 2 : JP);
          return AP && PP.set(new Uint16Array(AP)), PP
        }
        case 6: {
          const PP = "number" !== typeof JP ? new Int32Array(JP) : new Int32Array(RP ? JP / 4 : JP);
          return AP && PP.set(new Int32Array(AP)), PP
        }
        case 7:
        case 11:
        case 12:
        case 13:
        case 14:
        case 15: {
          const PP = "number" !== typeof JP ? new Uint32Array(JP) : new Uint32Array(RP ? JP / 4 : JP);
          return AP && PP.set(new Uint32Array(AP)), PP
        }
        case 1: {
          const PP = "number" !== typeof JP ? new Float32Array(JP) : new Float32Array(RP ? JP / 4 : JP);
          return AP && PP.set(new Float32Array(AP)), PP
        }
      }
      const fP = new Uint8Array(JP);
      return AP && fP.set(new Uint8Array(AP)), fP
    }
  },
  44430: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => wP,
      h: () => IP,
      j: () => lP,
      m: () => fP
    });
    const AP = {};

    function fP(PP) {
      if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !AP[PP]) return AP[PP] = !0, `${PP} needs to be imported before as it contains a side-effect required by your code.`
    }
    const sP = {};
    let SP = !1,
      GP = 0;

    function lP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const AP = function() {
        if ((RP || SP) && 0 === GP) {
          const RP = `${PP}.${JP}`;
          sP[RP] || (sP[RP] = !0, console.warn(`[Babylon.js] ${RP}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
        }
      };
      return AP.__isSideEffectStub = !0, AP
    }

    function wP(PP) {
      return !!PP && !PP.__isSideEffectStub
    }

    function IP(PP, JP) {
      return {
        get() {},
        set(PP) {
          Object.defineProperty(this, JP, {
            value: PP,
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
  44414: (PP, JP, RP) => {
    function AP() {
      return "undefined" !== typeof window
    }

    function fP() {
      return "undefined" !== typeof navigator
    }

    function sP() {
      return "undefined" !== typeof document
    }

    function SP(PP) {
      let JP = "",
        RP = PP.firstChild;
      for (; RP;) 3 === RP.nodeType && (JP += RP.textContent), RP = RP.nextSibling;
      return JP
    }
    RP.d(JP, {
      d: () => SP,
      f: () => sP,
      h: () => fP,
      i: () => AP
    })
  },
  44602: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP,
      h: () => fP,
      l: () => sP
    });
    class AP extends Error {}
    AP._setPrototypeOf = Object.setPrototypeOf || ((PP, JP) => (PP.__proto__ = JP, PP));
    const fP = {
      MeshInvalidPositionsError: 0,
      UnsupportedTextureError: 1e3,
      GLTFLoaderUnexpectedMagicError: 2e3,
      SceneLoaderError: 3e3,
      LoadFileError: 4e3,
      RequestFileError: 4001,
      ReadFileError: 4002
    };
    class sP extends AP {
      constructor(PP, JP, RP) {
        super(PP), this.errorCode = JP, this.innerError = RP, this.name = "RuntimeError", AP._setPrototypeOf(this, sP.prototype)
      }
    }
  },
  44591: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => OP,
      g: () => HP,
      h: () => YP,
      j: () => WP,
      m: () => hP,
      q: () => DP,
      u: () => TP,
      v: () => cP,
      z: () => aP,
      C: () => ZP
    });
    var AP = RP(44597),
      fP = RP(44414),
      sP = RP(40997);
    class SP {}
    SP.FilesToLoad = {};
    var GP = RP(44602),
      lP = RP(44611),
      wP = RP(40988),
      IP = RP(44422),
      gP = RP(44439),
      jP = RP(42702),
      vP = RP(44446),
      yP = RP(44616);
    const zP = new RegExp(/^data:([^,]+\/[^,]+)?;base64,/i);
    class pP extends GP.l {
      constructor(PP, JP) {
        super(PP, GP.h.LoadFileError), this.name = "LoadFileError", GP.d._setPrototypeOf(this, pP.prototype), JP instanceof AP.e ? this.request = JP : this.file = JP
      }
    }
    class xP extends GP.l {
      constructor(PP, JP) {
        super(PP, GP.h.RequestFileError), this.request = JP, this.name = "RequestFileError", GP.d._setPrototypeOf(this, xP.prototype)
      }
    }
    class LP extends GP.l {
      constructor(PP, JP) {
        super(PP, GP.h.ReadFileError), this.file = JP, this.name = "ReadFileError", GP.d._setPrototypeOf(this, LP.prototype)
      }
    }
    const HP = {
        DefaultRetryStrategy: class {
          static ExponentialBackoff() {
            let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
              JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
            return (RP, AP, fP) => 0 !== AP.status || fP >= PP || -1 !== RP.indexOf("file:") ? -1 : Math.pow(2, fP) * JP
          }
        }.ExponentialBackoff(),
        BaseUrl: "",
        CorsBehavior: "anonymous",
        PreprocessUrl: PP => PP,
        ScriptBaseUrl: "",
        ScriptPreprocessUrl: PP => PP,
        CleanUrl: PP => PP = PP.replace(/#/gm, "%23")
      },
      ZP = (PP, JP) => {
        if ((!PP || 0 !== PP.indexOf("data:")) && HP.CorsBehavior)
          if ("string" === typeof HP.CorsBehavior || HP.CorsBehavior instanceof String) JP.crossOrigin = HP.CorsBehavior;
          else {
            const RP = HP.CorsBehavior(PP);
            RP && (JP.crossOrigin = RP)
          }
      },
      nP = {
        getRequiredSize: null
      },
      DP = function(PP, JP, RP, fP) {
        let sP, GP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
          IP = arguments.length > 5 ? arguments[5] : void 0,
          gP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : wP.b.LastCreatedEngine;
        if ("undefined" === typeof HTMLImageElement && !gP?._features.forceBitmapOverHTMLImageElement) return RP("LoadImage is only supported in web or BabylonNative environments."), null;
        if (gP?._features.forceBitmapOverHTMLImageElement && "string" !== typeof PP && "undefined" !== typeof Blob) {
          let AP;
          if (PP instanceof Blob) AP = PP;
          else {
            const JP = PP instanceof ArrayBuffer ? PP : (0, yP.p)(PP);
            AP = new Blob([JP], {
              type: GP
            })
          }
          return gP.createImageBitmap(AP, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...IP
          }).then(JP).catch((JP => {
            RP && RP("Error while trying to load image: " + PP, JP)
          })), null
        }
        let jP = !1;
        if (PP instanceof ArrayBuffer || ArrayBuffer.isView(PP))
          if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
            let JP;
            JP = PP instanceof ArrayBuffer ? PP : (0, yP.p)(PP), sP = URL.createObjectURL(new Blob([JP], {
              type: GP
            })), jP = !0
          } else sP = `data:${GP};base64,` + (0, lP.i)(PP);
        else PP instanceof Blob ? (sP = URL.createObjectURL(PP), jP = !0) : (sP = HP.CleanUrl(PP), sP = HP.PreprocessUrl(sP));
        const vP = JP => {
          if (RP) {
            const AP = sP || PP.toString();
            RP(`Error while trying to load image: ${0===AP.indexOf("http")||AP.length<=128?AP:AP.slice(0,128)+"..."}`, JP)
          }
        };
        if (gP?._features.forceBitmapOverHTMLImageElement) return hP(sP, (AP => {
          gP.createImageBitmap(new Blob([AP], {
            type: GP
          }), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...IP
          }).then((PP => {
            JP(PP), jP && URL.revokeObjectURL(sP)
          })).catch((JP => {
            RP && RP("Error while trying to load image: " + PP, JP)
          }))
        }), void 0, fP || void 0, !0, ((PP, JP) => {
          vP(JP)
        })), null;
        const zP = new Image;
        if (nP.getRequiredSize) {
          const JP = nP.getRequiredSize(PP);
          JP.width && (zP.width = JP.width), JP.height && (zP.height = JP.height)
        }
        ZP(sP, zP);
        const pP = [],
          xP = () => {
            for (const PP of pP) PP.target.removeEventListener(PP.name, PP.handler);
            pP.length = 0
          };
        pP.push({
          target: zP,
          name: "load",
          handler: () => {
            xP(), JP(zP), jP && zP.src && URL.revokeObjectURL(zP.src)
          }
        }), pP.push({
          target: zP,
          name: "error",
          handler: PP => {
            xP(), vP(PP), jP && zP.src && URL.revokeObjectURL(zP.src)
          }
        }), pP.push({
          target: document,
          name: "securitypolicyviolation",
          handler: PP => {
            if (PP.blockedURI !== zP.src || "xg" === PP.disposition) return;
            xP();
            const JP = new Error(`CSP violation of policy ${PP.effectiveDirective} ${PP.blockedURI}. Current policy is ${PP.originalPolicy}`);
            wP.b.UseFallbackTexture = !1, vP(JP), jP && zP.src && URL.revokeObjectURL(zP.src), zP.src = ""
          }
        }), (() => {
          for (const PP of pP) PP.target.addEventListener(PP.name, PP.handler)
        })();
        const LP = "blob:" === sP.substring(0, 5),
          DP = "data:" === sP.substring(0, 5),
          TP = () => {
            LP || DP || !AP.e.IsCustomRequestAvailable ? zP.src = sP : hP(sP, ((PP, JP, RP) => {
              const AP = new Blob([PP], {
                  type: !GP && RP ? RP : GP
                }),
                fP = URL.createObjectURL(AP);
              jP = !0, zP.src = fP
            }), void 0, fP || void 0, !0, ((PP, JP) => {
              vP(JP)
            }))
          },
          aP = () => {
            fP && fP.loadImage(sP, zP)
          };
        if (!LP && !DP && fP && fP.enableTexturesOffline) fP.open(aP, TP);
        else {
          if (-1 !== sP.indexOf("file:")) {
            const PP = decodeURIComponent(sP.substring(5).toLowerCase());
            if (SP.FilesToLoad[PP] && "undefined" !== typeof URL) {
              try {
                let JP;
                try {
                  JP = URL.createObjectURL(SP.FilesToLoad[PP])
                } catch (YP) {
                  JP = URL.createObjectURL(SP.FilesToLoad[PP])
                }
                zP.src = JP, jP = !0
              } catch (iP) {
                zP.src = ""
              }
              return zP
            }
          }
          TP()
        }
        return zP
      },
      TP = (PP, JP, RP, AP, fP) => {
        const SP = new FileReader,
          GP = {
            onCompleteObservable: new sP.b,
            abort: () => SP.abort()
          };
        return SP.onloadend = () => GP.onCompleteObservable.notifyObservers(GP), fP && (SP.onerror = () => {
          fP(new LP(`Unable to read ${PP.name}`, PP))
        }), SP.onload = PP => {
          JP(PP.target.result)
        }, RP && (SP.onprogress = RP), AP ? SP.readAsArrayBuffer(PP) : SP.readAsText(PP), GP
      },
      hP = (PP, JP, RP, AP, fP, lP, wP) => {
        if (PP.name) return TP(PP, JP, RP, fP, lP ? PP => {
          lP(void 0, PP)
        } : void 0);
        const IP = PP;
        if (-1 !== IP.indexOf("file:")) {
          let PP = decodeURIComponent(IP.substring(5).toLowerCase());
          0 === PP.indexOf("./") && (PP = PP.substring(2));
          const AP = SP.FilesToLoad[PP];
          if (AP) return TP(AP, JP, RP, fP, lP ? PP => lP(void 0, new pP(PP.message, PP.file)) : void 0)
        }
        const {
          match: gP,
          type: yP
        } = mP(IP);
        if (gP) {
          const PP = {
            onCompleteObservable: new sP.b,
            abort: () => () => {}
          };
          try {
            const PP = fP ? OP(IP) : rP(IP);
            JP(PP, void 0, yP)
          } catch (GP) {
            lP ? lP(void 0, GP) : jP.e.Error(GP.message || "Failed to parse the Data URL")
          }
          return vP.b.SetImmediate((() => {
            PP.onCompleteObservable.notifyObservers(PP)
          })), PP
        }
        return aP(IP, ((PP, RP) => {
          JP(PP, RP?.responseURL, RP?.getResponseHeader("content-type"))
        }), RP, AP, fP, lP ? PP => {
          lP(PP.request, new pP(PP.message, PP.request))
        } : void 0, wP)
      },
      aP = (PP, JP, RP, SP, GP, lP, IP) => {
        null !== SP && (SP ?? (SP = wP.b.LastCreatedScene?.offlineProvider)), PP = HP.CleanUrl(PP), PP = HP.PreprocessUrl(PP);
        const gP = HP.BaseUrl + PP;
        let vP = !1;
        const yP = {
            onCompleteObservable: new sP.b,
            abort: () => vP = !0
          },
          zP = () => {
            let PP, sP = new AP.e,
              SP = null;
            const wP = () => {
              sP && (RP && sP.removeEventListener("progress", RP), PP && sP.removeEventListener("readystatechange", PP), sP.removeEventListener("loadend", zP))
            };
            let zP = () => {
              wP(), yP.onCompleteObservable.notifyObservers(yP), yP.onCompleteObservable.clear(), RP = void 0, PP = null, zP = null, lP = void 0, IP = void 0, JP = void 0
            };
            yP.abort = () => {
              vP = !0, zP && zP(), sP && sP.readyState !== (XMLHttpRequest.DONE || 4) && sP.abort(), null !== SP && (clearTimeout(SP), SP = null), sP = null
            };
            const pP = PP => {
                const JP = PP.message || "Unknown error";
                lP && sP ? lP(new xP(JP, sP)) : jP.e.Error(JP)
              },
              LP = jP => {
                if (sP) {
                  if (sP.open("GET", gP), IP) try {
                    IP(sP)
                  } catch (yP) {
                    return void pP(yP)
                  }
                  GP && (sP.responseType = "arraybuffer"), RP && sP.addEventListener("progress", RP), zP && sP.addEventListener("loadend", zP), PP = () => {
                    if (!vP && sP && sP.readyState === (XMLHttpRequest.DONE || 4)) {
                      if (PP && sP.removeEventListener("readystatechange", PP), sP.status >= 200 && sP.status < 300 || 0 === sP.status && (!(0, fP.i)() || iP())) {
                        const PP = GP ? sP.response : sP.responseText;
                        if (null !== PP) {
                          try {
                            JP && JP(PP, sP)
                          } catch (yP) {
                            pP(yP)
                          }
                          return
                        }
                      }
                      const RP = HP.DefaultRetryStrategy;
                      if (RP) {
                        const PP = RP(gP, sP, jP);
                        if (-1 !== PP) return wP(), sP = new AP.e, void(SP = setTimeout((() => LP(jP + 1)), PP))
                      }
                      const IP = new xP("Error status: " + sP.status + " " + sP.statusText + " - Unable to load " + gP, sP);
                      lP && lP(IP)
                    }
                  }, sP.addEventListener("readystatechange", PP), sP.send()
                }
              };
            LP(0)
          };
        if (SP && SP.enableSceneOffline && !PP.startsWith("blob:")) {
          const AP = PP => {
              PP && PP.status > 400 ? lP && lP(PP) : zP()
            },
            fP = () => {
              SP && SP.loadFile(HP.BaseUrl + PP, (PP => {
                !vP && JP && JP(PP), yP.onCompleteObservable.notifyObservers(yP)
              }), RP ? PP => {
                !vP && RP && RP(PP)
              } : void 0, AP, GP)
            };
          SP.open(fP, AP)
        } else zP();
        return yP
      },
      YP = PP => {
        const {
          match: JP,
          type: RP
        } = mP(PP);
        if (JP) return RP || void 0;
        const AP = PP.lastIndexOf(".");
        switch (PP.substring(AP + 1).toLowerCase()) {
          case "glb":
            return "model/gltf-binary";
          case "bin":
            return "application/octet-stream";
          case "JC":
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
      iP = () => "undefined" !== typeof location && "file:" === location.protocol,
      WP = PP => zP.test(PP),
      mP = PP => {
        const JP = zP.exec(PP);
        if (null === JP || 0 === JP.length) return {
          match: !1,
          type: ""
        };
        return {
          match: !0,
          type: JP[0].replace("data:", "").replace(";base64,", "")
        }
      };

    function OP(PP) {
      return (0, lP.b)(PP.split(",")[1])
    }
    const rP = PP => (0, lP.f)(PP.split(",")[1]);
    let XP;
    const oP = (PP, JP, RP, AP, fP, sP, SP, GP, lP, wP) => {
      XP = {
        DecodeBase64UrlToBinary: PP,
        DecodeBase64UrlToString: JP,
        DefaultRetryStrategy: RP.DefaultRetryStrategy,
        BaseUrl: RP.BaseUrl,
        CorsBehavior: RP.CorsBehavior,
        PreprocessUrl: RP.PreprocessUrl,
        IsBase64DataUrl: AP,
        IsFileURL: fP,
        LoadFile: sP,
        LoadImage: SP,
        ReadFile: GP,
        RequestFile: lP,
        SetCorsBehavior: wP
      }, Object.defineProperty(XP, "DefaultRetryStrategy", {
        get: function() {
          return RP.DefaultRetryStrategy
        },
        set: function(PP) {
          RP.DefaultRetryStrategy = PP
        }
      }), Object.defineProperty(XP, "BaseUrl", {
        get: function() {
          return RP.BaseUrl
        },
        set: function(PP) {
          RP.BaseUrl = PP
        }
      }), Object.defineProperty(XP, "PreprocessUrl", {
        get: function() {
          return RP.PreprocessUrl
        },
        set: function(PP) {
          RP.PreprocessUrl = PP
        }
      }), Object.defineProperty(XP, "CorsBehavior", {
        get: function() {
          return RP.CorsBehavior
        },
        set: function(PP) {
          RP.CorsBehavior = PP
        }
      })
    };
    let NP = !1;

    function cP() {
      NP || (NP = !0, oP(OP, rP, HP, WP, iP, hP, DP, TP, aP, ZP), IP.e.loadFile = hP, IP.e.loadImage = DP, gP.l.loadFile = hP)
    }
  },
  44618: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => GP,
      f: () => sP,
      i: () => SP
    });
    let AP = null;

    function fP() {
      if (AP) return AP;
      const PP = new ArrayBuffer(4),
        JP = new Float32Array(PP),
        RP = new Uint32Array(PP),
        fP = new Uint32Array(512),
        sP = new Uint32Array(512);
      for (let AP = 0; AP < 256; ++AP) {
        const PP = AP - 127;
        PP < -24 ? (fP[AP] = 0, fP[256 | AP] = 32768, sP[AP] = 24, sP[256 | AP] = 24) : PP < -14 ? (fP[AP] = 1024 >> -PP - 14, fP[256 | AP] = 1024 >> -PP - 14 | 32768, sP[AP] = -PP - 1, sP[256 | AP] = -PP - 1) : PP <= 15 ? (fP[AP] = PP + 15 << 10, fP[256 | AP] = PP + 15 << 10 | 32768, sP[AP] = 13, sP[256 | AP] = 13) : PP < 128 ? (fP[AP] = 31744, fP[256 | AP] = 64512, sP[AP] = 24, sP[256 | AP] = 24) : (fP[AP] = 31744, fP[256 | AP] = 64512, sP[AP] = 13, sP[256 | AP] = 13)
      }
      const SP = new Uint32Array(2048),
        GP = new Uint32Array(64),
        lP = new Uint32Array(64);
      for (let AP = 1; AP < 1024; ++AP) {
        let PP = AP << 13,
          JP = 0;
        for (; 0 === (8388608 & PP);) PP <<= 1, JP -= 8388608;
        PP &= -8388609, JP += 947912704, SP[AP] = PP | JP
      }
      for (let AP = 1024; AP < 2048; ++AP) SP[AP] = 939524096 + (AP - 1024 << 13);
      for (let AP = 1; AP < 31; ++AP) GP[AP] = AP << 23;
      GP[31] = 1199570944, GP[32] = 2147483648;
      for (let AP = 33; AP < 63; ++AP) GP[AP] = 2147483648 + (AP - 32 << 23);
      GP[63] = 3347054592;
      for (let AP = 1; AP < 64; ++AP) 32 !== AP && (lP[AP] = 1024);
      return AP = {
        floatView: JP,
        uint32View: RP,
        baseTable: fP,
        shiftTable: sP,
        mantissaTable: SP,
        exponentTable: GP,
        offsetTable: lP
      }, AP
    }
    const sP = 65504;

    function SP(PP) {
      const JP = fP();
      JP.floatView[0] = PP;
      const RP = JP.uint32View[0],
        AP = RP >> 23 & 511;
      return JP.baseTable[AP] + ((8388607 & RP) >> JP.shiftTable[AP])
    }

    function GP(PP) {
      const JP = fP();
      return JP.uint32View[0] = JP.mantissaTable[JP.offsetTable[PP >> 10] + (1023 & PP)] + JP.exponentTable[PP >> 10], JP.floatView[0]
    }
  },
  44611: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP,
      f: () => fP,
      i: () => AP
    });
    const AP = PP => {
        const JP = ArrayBuffer.isView(PP) ? new Uint8Array(PP.buffer, PP.byteOffset, PP.byteLength) : new Uint8Array(PP);
        return "function" === typeof JP.toBase64 ? JP.toBase64() : function(PP) {
          const JP = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
          let RP, AP, fP, sP, SP, GP, lP, wP = "",
            IP = 0;
          for (; IP < PP.length;) RP = PP[IP++], AP = IP < PP.length ? PP[IP++] : Number.NaN, fP = IP < PP.length ? PP[IP++] : Number.NaN, sP = RP >> 2, SP = (3 & RP) << 4 | AP >> 4, GP = (15 & AP) << 2 | fP >> 6, lP = 63 & fP, isNaN(AP) ? GP = lP = 64 : isNaN(fP) && (lP = 64), wP += JP.charAt(sP) + JP.charAt(SP) + JP.charAt(GP) + JP.charAt(lP);
          return wP
        }(JP)
      },
      fP = PP => atob(PP),
      sP = PP => "function" === typeof Uint8Array.fromBase64 ? Uint8Array.fromBase64(PP).buffer : function(PP) {
        const JP = fP(PP),
          RP = JP.length,
          AP = new Uint8Array(new ArrayBuffer(RP));
        for (let fP = 0; fP < RP; fP++) AP[fP] = JP.charCodeAt(fP);
        return AP.buffer
      }(PP)
  },
  44446: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP,
      d: () => SP
    });
    let AP = [];
    class fP {
      static SetImmediate(PP) {
        0 === AP.length && setTimeout((() => {
          const PP = AP;
          AP = [];
          for (const JP of PP) JP()
        }), 1), AP.push(PP)
      }
    }

    function sP(PP, JP, RP) {
      try {
        if (PP()) return JP(), !0
      } catch (AP) {
        return RP?.(AP), !0
      }
      return !1
    }
    const SP = function(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
        fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
        SP = arguments.length > 6 ? arguments[6] : void 0;
      if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && sP(PP, JP, RP)) return null;
      const GP = setInterval((() => {
        sP(PP, JP, RP) ? clearInterval(GP) : (fP -= AP, fP < 0 && (clearInterval(GP), RP?.(new Error("Operation timed out after maximum retries. " + (SP || "")), !0)))
      }), AP);
      return () => clearInterval(GP)
    }
  },
  44597: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP
    });
    class AP {
      constructor() {
        this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
      }
      static get IsCustomRequestAvailable() {
        return Object.keys(AP.CustomRequestHeaders).length > 0 || AP.CustomRequestModifiers.length > 0
      }
      static _CleanUrl(PP) {
        return PP = (PP = PP.replace("file:http:", "http:")).replace("file:https:", "https:")
      }
      static _ShouldSkipRequestModifications(PP) {
        return AP.SkipRequestModificationForBabylonCDN && (PP.includes("preview.babylonjs.com") || PP.includes("cdn.babylonjs.com"))
      }
      static _CollectCustomizations(PP) {
        const JP = {
          ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
        };
        if (AP._ShouldSkipRequestModifications(PP)) return {
          url: PP,
          headers: JP
        };
        for (const fP in AP.CustomRequestHeaders) {
          const PP = AP.CustomRequestHeaders[fP];
          PP && (JP[fP] = PP)
        }
        const RP = {
          setRequestHeader: (PP, RP) => {
            JP[PP] = RP
          }
        };
        for (const fP of AP.CustomRequestModifiers) {
          if (AP._ShouldSkipRequestModifications(PP)) break;
          const JP = fP(RP, PP);
          "string" === typeof JP && (PP = JP)
        }
        return {
          url: PP,
          headers: JP
        }
      }
      static async FetchAsync(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const RP = JP.method ?? "GET";
        if ("undefined" !== typeof fetch) {
          const {
            url: fP,
            headers: sP
          } = AP._CollectCustomizations(AP._CleanUrl(PP), JP.headers ?? {});
          return await fetch(fP, {
            method: RP,
            headers: sP,
            body: JP.body ?? void 0
          })
        }
        return await new Promise(((fP, sP) => {
          const SP = new AP;
          SP.responseType = "arraybuffer", SP.addEventListener("readystatechange", (() => {
            if (4 === SP.readyState)
              if (SP.status >= 200 && SP.status < 300) {
                const PP = "undefined" !== typeof Headers ? new Headers : void 0,
                  JP = SP.getResponseHeader("Content-Type");
                JP && PP && PP.set("Content-Type", JP), "undefined" !== typeof Response ? fP(new Response(SP.response, {
                  status: SP.status,
                  statusText: SP.statusText,
                  headers: PP
                })) : fP({
                  ok: !0,
                  status: SP.status,
                  statusText: SP.statusText,
                  headers: {
                    get: PP => SP.getResponseHeader(PP)
                  },
                  arrayBuffer: async () => await Promise.resolve(SP.response)
                })
              } else sP(new Error(`HTTP ${SP.status} loading '${SP.requestURL}': ${SP.statusText}`))
          })), SP.open(RP, PP, JP.headers), SP.send(JP.body ?? null)
        }))
      }
      get requestURL() {
        return this._requestURL
      }
      get onprogress() {
        return this._xhr.onprogress
      }
      set onprogress(PP) {
        this._xhr.onprogress = PP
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
      set responseType(PP) {
        this._xhr.responseType = PP
      }
      get timeout() {
        return this._xhr.timeout
      }
      set timeout(PP) {
        this._xhr.timeout = PP
      }
      addEventListener(PP, JP, RP) {
        this._xhr.addEventListener(PP, JP, RP)
      }
      removeEventListener(PP, JP, RP) {
        this._xhr.removeEventListener(PP, JP, RP)
      }
      abort() {
        this._xhr.abort()
      }
      send(PP) {
        this._xhr.send(PP)
      }
      open(PP, JP, RP) {
        const {
          url: fP,
          headers: sP
        } = AP._CollectCustomizations(JP, RP);
        this._requestURL = AP._CleanUrl(fP), this._xhr.open(PP, this._requestURL, !0);
        for (const AP in sP) this._xhr.setRequestHeader(AP, sP[AP])
      }
      setRequestHeader(PP, JP) {
        this._xhr.setRequestHeader(PP, JP)
      }
      getResponseHeader(PP) {
        return this._xhr.getResponseHeader(PP)
      }
    }
    AP.CustomRequestHeaders = {}, AP.CustomRequestModifiers = new Array, AP.SkipRequestModificationForBabylonCDN = !0
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);