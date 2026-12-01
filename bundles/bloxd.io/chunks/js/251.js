/*! For license information please see 1zrnn8.251.aae5deb0.chunk.js.LICENSE.txt */
export const id = 251;
export const ids = [251];
export const modules = {
  42444: (ee, Me, Pe) => {
    function Be() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function fe(ee) {
      return ee instanceof Uint8Array && (!Be() || !Buffer.isBuffer(ee))
    }

    function Ee(ee) {
      return ee instanceof ArrayBuffer
    }

    function Ne(ee) {
      return !!Be() && Buffer.isBuffer(ee)
    }
    var Qe = Pe(42453).e,
      Fe = Pe(42457).d,
      ge = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    Me.c = function(ee) {
      if (!fe(ee) && !Ee(ee) && !Ne(ee)) throw new TypeError(ge);
      var Me = !1,
        Pe = !1;
      fe(ee) ? Me = !0 : Ee(ee) && (Pe = !0, ee = new Uint8Array(ee));
      var Be, Qe, Ue, Ke = new Fe(ee),
        ke = Ke.maxCompressedLength();
      if (Me ? (Be = new Uint8Array(ke), Ue = Ke.compressToBuffer(Be)) : Pe ? (Be = new ArrayBuffer(ke), Qe = new Uint8Array(Be), Ue = Ke.compressToBuffer(Qe)) : (Be = Buffer.alloc(ke), Ue = Ke.compressToBuffer(Be)), !Be.slice) {
        var ie = new Uint8Array(Array.prototype.slice.call(Be, 0, Ue));
        if (Me) return ie;
        if (Pe) return ie.buffer;
        throw new Error("Not implemented")
      }
      return Be.slice(0, Ue)
    }
  },
  42457: (ee, Me) => {
    var Pe = new Array(15);

    function Be(ee, Me) {
      return 506832829 * ee >>> Me
    }

    function fe(ee, Me) {
      return ee[Me] + (ee[Me + 1] << 8) + (ee[Me + 2] << 16) + (ee[Me + 3] << 24)
    }

    function Ee(ee, Me, Pe) {
      return ee[Me] === ee[Pe] && ee[Me + 1] === ee[Pe + 1] && ee[Me + 2] === ee[Pe + 2] && ee[Me + 3] === ee[Pe + 3]
    }

    function Ne(ee, Me, Pe, Be, fe) {
      return Pe <= 60 ? (Be[fe] = Pe - 1 << 2, fe += 1) : Pe < 256 ? (Be[fe] = 240, Be[fe + 1] = Pe - 1, fe += 2) : (Be[fe] = 244, Be[fe + 1] = Pe - 1 & 255, Be[fe + 2] = Pe - 1 >>> 8, fe += 3),
        function(ee, Me, Pe, Be, fe) {
          var Ee;
          for (Ee = 0; Ee < fe; Ee++) Pe[Be + Ee] = ee[Me + Ee]
        }(ee, Me, Be, fe, Pe), fe + Pe
    }

    function Qe(ee, Me, Pe, Be) {
      return Be < 12 && Pe < 2048 ? (ee[Me] = 1 + (Be - 4 << 2) + (Pe >>> 8 << 5), ee[Me + 1] = 255 & Pe, Me + 2) : (ee[Me] = 2 + (Be - 1 << 2), ee[Me + 1] = 255 & Pe, ee[Me + 2] = Pe >>> 8, Me + 3)
    }

    function Fe(ee, Me, Pe, Be) {
      for (; Be >= 68;) Me = Qe(ee, Me, Pe, 64), Be -= 64;
      return Be > 64 && (Me = Qe(ee, Me, Pe, 60), Be -= 60), Qe(ee, Me, Pe, Be)
    }

    function ge(ee, Me, Qe, ge, Ue) {
      for (var Ke = 1; 1 << Ke <= Qe && Ke <= 14;) Ke += 1;
      var ke = 32 - (Ke -= 1);
      "undefined" === typeof Pe[Ke] && (Pe[Ke] = new Uint16Array(1 << Ke));
      var ie, de = Pe[Ke];
      for (ie = 0; ie < de.length; ie++) de[ie] = 0;
      var me, Oe, Re, ue, Ze, Se, re, Ie, De, be, ve = Me + Qe,
        ne = Me,
        Ae = Me,
        ae = !0;
      if (Qe >= 15)
        for (me = ve - 15, Re = Be(fe(ee, Me += 1), ke); ae;) {
          Se = 32, ue = Me;
          do {
            if (Oe = Re, re = Se >>> 5, Se += 1, ue = (Me = ue) + re, Me > me) {
              ae = !1;
              break
            }
            Re = Be(fe(ee, ue), ke), Ze = ne + de[Oe], de[Oe] = Me - ne
          } while (!Ee(ee, Me, Ze));
          if (!ae) break;
          Ue = Ne(ee, Ae, Me - Ae, ge, Ue);
          do {
            for (Ie = Me, De = 4; Me + De < ve && ee[Me + De] === ee[Ze + De];) De += 1;
            if (Me += De, Ue = Fe(ge, Ue, Ie - Ze, De), Ae = Me, Me >= me) {
              ae = !1;
              break
            }
            de[Be(fe(ee, Me - 1), ke)] = Me - 1 - ne, Ze = ne + de[be = Be(fe(ee, Me), ke)], de[be] = Me - ne
          } while (Ee(ee, Me, Ze));
          if (!ae) break;
          Re = Be(fe(ee, Me += 1), ke)
        }
      return Ae < ve && (Ue = Ne(ee, Ae, ve - Ae, ge, Ue)), Ue
    }

    function Ue(ee) {
      this.array = ee
    }
    Ue.prototype.maxCompressedLength = function() {
      var ee = this.array.length;
      return 32 + ee + Math.floor(ee / 6)
    }, Ue.prototype.compressToBuffer = function(ee) {
      var Me, Pe = this.array,
        Be = Pe.length,
        fe = 0,
        Ee = 0;
      for (Ee = function(ee, Me, Pe) {
          do {
            Me[Pe] = 127 & ee, (ee >>>= 7) > 0 && (Me[Pe] += 128), Pe += 1
          } while (ee > 0);
          return Pe
        }(Be, ee, Ee); fe < Be;) Ee = ge(Pe, fe, Me = Math.min(Be - fe, 65536), ee, Ee), fe += Me;
      return Ee
    }, Me.d = Ue
  },
  42453: (ee, Me) => {
    var Pe = [0, 255, 65535, 16777215, 4294967295];

    function Be(ee, Me, Pe, Be, fe) {
      var Ee;
      for (Ee = 0; Ee < fe; Ee++) Pe[Be + Ee] = ee[Me + Ee]
    }

    function fe(ee, Me, Pe, Be) {
      var fe;
      for (fe = 0; fe < Be; fe++) ee[Me + fe] = ee[Me - Pe + fe]
    }

    function Ee(ee) {
      this.array = ee, this.pos = 0
    }
    Ee.prototype.readUncompressedLength = function() {
      for (var ee, Me, Pe = 0, Be = 0; Be < 32 && this.pos < this.array.length;) {
        if (ee = this.array[this.pos], this.pos += 1, (Me = 127 & ee) << Be >>> Be !== Me) return -1;
        if (Pe |= Me << Be, ee < 128) return Pe;
        Be += 7
      }
      return -1
    }, Ee.prototype.uncompressToBuffer = function(ee) {
      for (var Me, Ee, Ne, Qe, Fe = this.array, ge = Fe.length, Ue = this.pos, Ke = 0; Ue < Fe.length;)
        if (Me = Fe[Ue], Ue += 1, 0 === (3 & Me)) {
          if ((Ee = 1 + (Me >>> 2)) > 60) {
            if (Ue + 3 >= ge) return !1;
            Ne = Ee - 60, Ee = 1 + ((Ee = Fe[Ue] + (Fe[Ue + 1] << 8) + (Fe[Ue + 2] << 16) + (Fe[Ue + 3] << 24)) & Pe[Ne]), Ue += Ne
          }
          if (Ue + Ee > ge) return !1;
          Be(Fe, Ue, ee, Ke, Ee), Ue += Ee, Ke += Ee
        } else {
          switch (3 & Me) {
            case 1:
              Ee = 4 + (Me >>> 2 & 7), Qe = Fe[Ue] + (Me >>> 5 << 8), Ue += 1;
              break;
            case 2:
              if (Ue + 1 >= ge) return !1;
              Ee = 1 + (Me >>> 2), Qe = Fe[Ue] + (Fe[Ue + 1] << 8), Ue += 2;
              break;
            case 3:
              if (Ue + 3 >= ge) return !1;
              Ee = 1 + (Me >>> 2), Qe = Fe[Ue] + (Fe[Ue + 1] << 8) + (Fe[Ue + 2] << 16) + (Fe[Ue + 3] << 24), Ue += 4
          }
          if (0 === Qe || Qe > Ke) return !1;
          fe(ee, Ke, Qe, Ee), Ke += Ee
        } return !0
    }, Me.e = Ee
  },
  38338: ee => {
    ee.exports = function(ee, Me, Pe, Be) {
      var fe = self || window;
      try {
        try {
          var Ee;
          try {
            Ee = new fe.Blob([ee])
          } catch (ge) {
            (Ee = new(fe.BlobBuilder || fe.WebKitBlobBuilder || fe.MozBlobBuilder || fe.MSBlobBuilder)).append(ee), Ee = Ee.getBlob()
          }
          var Ne = fe.URL || fe.webkitURL,
            Qe = Ne.createObjectURL(Ee),
            Fe = new fe[Me](Qe, Pe);
          return Ne.revokeObjectURL(Qe), Fe
        } catch (ge) {
          return new fe[Me]("data:application/javascript,".concat(encodeURIComponent(ee)), Pe)
        }
      } catch (ge) {
        if (!Be) throw Error("Inline worker is not supported");
        return new fe[Me](Be, Pe)
      }
    }
  },
  42586: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee,
      f: () => fe,
      i: () => ge,
      j: () => ie,
      m: () => Ne,
      p: () => de
    });
    var Be = Pe(42592);
    const fe = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      Ee = [-1, 1, 2, 3, 4, 5, 6, 8],
      Ne = ee => {
        if (!ee || ee.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const Me = new Be.b(ee),
          Pe = Qe(Me),
          {
            frequencyIndex: fe,
            sampleRate: Ne
          } = Fe(Me),
          ge = Me.readBits(4);
        let Ue = null;
        ge >= 1 && ge <= 7 && (Ue = Ee[ge]);
        let Ke = Pe,
          ke = !1,
          ie = Ne;
        if (5 === Pe || 29 === Pe) ke = 29 === Pe, ie = Fe(Me).sampleRate, Ke = Qe(Me), 22 === Ke && Me.skipBits(4);
        else
          for (; Me.getBitsLeft() > 15;) {
            const ee = Me.pos;
            if (695 === Me.readBits(11)) {
              5 === Qe(Me) && Me.readBits(1) && (ie = Fe(Me).sampleRate, Me.getBitsLeft() > 11 && 1352 === Me.readBits(11) && (ke = !!Me.readBits(1)));
              break
            }
            Me.pos = ee + 1
          }
        return null !== Ue && Ue > 1 && (ke = !1), {
          objectType: Pe,
          coreObjectType: Ke,
          frequencyIndex: fe,
          channelConfiguration: ge,
          outputSampleRate: ie,
          outputNumberOfChannels: ke && 1 === Ue ? 2 : Ue
        }
      },
      Qe = ee => {
        const Me = ee.readBits(5);
        return 31 === Me ? 32 + ee.readBits(6) : Me
      },
      Fe = ee => {
        const Me = ee.readBits(4);
        return 15 === Me ? {
          frequencyIndex: Me,
          sampleRate: ee.readBits(24)
        } : {
          frequencyIndex: Me,
          sampleRate: Me < fe.length ? fe[Me] : null
        }
      },
      ge = ee => {
        const Me = 5 === ee.objectType || 29 === ee.objectType,
          Pe = 29 === ee.objectType,
          fe = Me ? ee.outputSampleRate / 2 : ee.outputSampleRate,
          Ne = Pe ? 1 : ee.outputNumberOfChannels,
          Qe = Ee.indexOf(Ne);
        if (-1 === Qe) throw new TypeError(`Unsupported number of channels: ${ee.outputNumberOfChannels}`);
        let Fe = 16;
        ee.objectType >= 32 && (Fe += 6), 15 === ke(fe) && (Fe += 24), Me && (Fe += 9, 15 === ke(ee.outputSampleRate) && (Fe += 24));
        const ge = Math.ceil(Fe / 8),
          ie = new Uint8Array(ge),
          de = new Be.b(ie);
        return Ue(de, ee.objectType), Ke(de, fe), de.writeBits(4, Qe), Me && (Ke(de, ee.outputSampleRate), Ue(de, 2)), de.writeBits(3, 0), ie
      },
      Ue = (ee, Me) => {
        Me < 32 ? ee.writeBits(5, Me) : (ee.writeBits(5, 31), ee.writeBits(6, Me - 32))
      },
      Ke = (ee, Me) => {
        const Pe = ke(Me);
        ee.writeBits(4, Pe), 15 === Pe && ee.writeBits(24, Me)
      },
      ke = ee => {
        const Me = fe.indexOf(ee);
        return -1 === Me ? 15 : Me
      },
      ie = ee => {
        const Me = new Uint8Array(7),
          Pe = new Be.b(Me),
          {
            coreObjectType: fe,
            frequencyIndex: Ee,
            channelConfiguration: Ne
          } = ee,
          Qe = fe - 1;
        return Pe.writeBits(12, 4095), Pe.writeBits(1, 0), Pe.writeBits(2, 0), Pe.writeBits(1, 1), Pe.writeBits(2, Qe), Pe.writeBits(4, Ee), Pe.writeBits(1, 0), Pe.writeBits(3, Ne), Pe.writeBits(1, 0), Pe.writeBits(1, 0), Pe.writeBits(1, 0), Pe.writeBits(1, 0), Pe.skipBits(13), Pe.writeBits(11, 2047), Pe.writeBits(2, 0), {
          header: Me,
          bitstream: Pe
        }
      },
      de = (ee, Me) => {
        ee.pos = 30, ee.writeBits(13, Me)
      }
  },
  42592: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Be
    });
    class Be {
      constructor(ee) {
        this.bytes = ee, this.pos = 0
      }
      seekToByte(ee) {
        this.pos = 8 * ee
      }
      readBit() {
        const ee = Math.floor(this.pos / 8),
          Me = this.bytes[ee] ?? 0,
          Pe = 7 - (7 & this.pos),
          Be = (Me & 1 << Pe) >> Pe;
        return this.pos++, Be
      }
      readBits(ee) {
        if (1 === ee) return this.readBit();
        let Me = 0;
        for (let Pe = 0; Pe < ee; Pe++) Me <<= 1, Me |= this.readBit();
        return Me
      }
      writeBits(ee, Me) {
        const Pe = this.pos + ee;
        for (let Be = this.pos; Be < Pe; Be++) {
          const ee = Math.floor(Be / 8);
          let fe = this.bytes[ee];
          const Ee = 7 - (7 & Be);
          fe &= ~(1 << Ee), fe |= (Me & 1 << Pe - Be - 1) >> Pe - Be - 1 << Ee, this.bytes[ee] = fe
        }
        this.pos = Pe
      }
      copyBits(ee, Me) {
        let Pe = 0;
        for (; Pe < ee - 7; Pe += 8) this.writeBits(8, Me.readBits(8));
        const Be = ee - Pe;
        Be > 0 && this.writeBits(Be, Me.readBits(Be))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const ee = this.pos / 8,
          Me = this.bytes[ee] ?? 0;
        return this.pos += 8, Me
      }
      skipBits(ee) {
        this.pos += ee
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const ee = new Be(this.bytes);
        return ee.pos = this.pos, ee
      }
    }
  },
  42605: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => te,
      i: () => Fe,
      m: () => eM,
      o: () => je,
      q: () => ge,
      t: () => xe,
      w: () => dM,
      A: () => Re,
      B: () => ue,
      E: () => se,
      F: () => re,
      H: () => ye,
      J: () => ce,
      O: () => Te,
      K: () => Ze,
      P: () => Ae,
      T: () => de,
      X: () => ne,
      Y: () => We,
      Z: () => ke,
      bb: () => ie,
      db: () => he,
      gb: () => KM,
      kb: () => PM,
      mb: () => pe,
      qb: () => He,
      tb: () => ze,
      vb: () => Se,
      zb: () => Ve
    });
    var Be = Pe(42597),
      fe = Pe(42571),
      Ee = Pe(42613);
    const Ne = [48e3, 44100, 32e3],
      Qe = [24e3, 22050, 16e3];
    var Fe, ge, Ue = Pe(42592),
      Ke = Pe(42618);
    ! function(ee) {
      ee[ee.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", ee[ee.SLICE_DPA = 2] = "SLICE_DPA", ee[ee.SLICE_DPB = 3] = "SLICE_DPB", ee[ee.SLICE_DPC = 4] = "SLICE_DPC", ee[ee.IDR = 5] = "IDR", ee[ee.SEI = 6] = "SEI", ee[ee.SPS = 7] = "SPS", ee[ee.PPS = 8] = "PPS", ee[ee.AUD = 9] = "AUD", ee[ee.SPS_EXT = 13] = "SPS_EXT"
    }(Fe || (Fe = {})),
    function(ee) {
      ee[ee.RASL_N = 8] = "RASL_N", ee[ee.RASL_R = 9] = "RASL_R", ee[ee.BLA_W_LP = 16] = "BLA_W_LP", ee[ee.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", ee[ee.VPS_NUT = 32] = "VPS_NUT", ee[ee.SPS_NUT = 33] = "SPS_NUT", ee[ee.PPS_NUT = 34] = "PPS_NUT", ee[ee.AUD_NUT = 35] = "AUD_NUT", ee[ee.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", ee[ee.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(ge || (ge = {}));
    const ke = function*(ee) {
        let Me = 0,
          Pe = -1;
        for (; Me < ee.length - 2;) {
          const Be = ee.indexOf(0, Me);
          if (-1 === Be || Be >= ee.length - 2) break;
          Me = Be;
          let fe = 0;
          Me + 3 < ee.length && 0 === ee[Me + 1] && 0 === ee[Me + 2] && 1 === ee[Me + 3] ? fe = 4 : 0 === ee[Me + 1] && 1 === ee[Me + 2] && (fe = 3), 0 !== fe ? (-1 !== Pe && Me > Pe && (yield {
            offset: Pe,
            length: Me - Pe
          }), Pe = Me + fe, Me = Pe) : Me++
        } - 1 !== Pe && Pe < ee.length && (yield {
          offset: Pe,
          length: ee.length - Pe
        })
      },
      ie = function*(ee, Me) {
        let Pe = 0;
        const Be = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
        for (; Pe + Me <= ee.length;) {
          let ee;
          1 === Me ? ee = Be.getUint8(Pe) : 2 === Me ? ee = Be.getUint16(Pe, !1) : 3 === Me ? ee = (0, fe.vb)(Be, Pe, !1) : ((0, fe.N)(4 === Me), ee = Be.getUint32(Pe, !1)), Pe += Me, yield {
            offset: Pe,
            length: ee
          }, Pe += ee
        }
      },
      de = ee => 31 & ee,
      me = ee => {
        const Me = [],
          Pe = ee.length;
        for (let Be = 0; Be < Pe; Be++) Be + 2 < Pe && 0 === ee[Be] && 0 === ee[Be + 1] && 3 === ee[Be + 2] ? (Me.push(0, 0), Be += 2) : Me.push(ee[Be]);
        return new Uint8Array(Me)
      },
      Oe = new Uint8Array([0, 0, 0, 1]),
      Re = ee => {
        const Me = ee.reduce(((ee, Me) => ee + Oe.byteLength + Me.byteLength), 0),
          Pe = new Uint8Array(Me);
        let Be = 0;
        for (const fe of ee) Pe.set(Oe, Be), Be += Oe.byteLength, Pe.set(fe, Be), Be += fe.byteLength;
        return Pe
      },
      ue = (ee, Me) => {
        const Pe = ee.reduce(((ee, Pe) => ee + Me + Pe.byteLength), 0),
          Be = new Uint8Array(Pe);
        let Ee = 0;
        for (const Ne of ee) {
          const ee = new DataView(Be.buffer, Be.byteOffset, Be.byteLength);
          switch (Me) {
            case 1:
              ee.setUint8(Ee, Ne.byteLength);
              break;
            case 2:
              ee.setUint16(Ee, Ne.byteLength, !1);
              break;
            case 3:
              (0, fe.fd)(ee, Ee, Ne.byteLength, !1);
              break;
            case 4:
              ee.setUint32(Ee, Ne.byteLength, !1)
          }
          Ee += Me, Be.set(Ne, Ee), Ee += Ne.byteLength
        }
        return Be
      },
      Ze = ee => {
        try {
          const Me = [],
            Pe = [],
            Be = [];
          for (const fe of ke(ee)) {
            const Ee = ee.subarray(fe.offset, fe.offset + fe.length),
              Ne = de(Ee[0]);
            Ne === Fe.SPS ? Me.push(Ee) : Ne === Fe.PPS ? Pe.push(Ee) : Ne === Fe.SPS_EXT && Be.push(Ee)
          }
          if (0 === Me.length) return null;
          if (0 === Pe.length) return null;
          const Ee = Me[0],
            Ne = De(Ee);
          (0, fe.N)(null !== Ne);
          const Qe = 100 === Ne.profileIdc || 110 === Ne.profileIdc || 122 === Ne.profileIdc || 144 === Ne.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: Ne.profileIdc,
            profileCompatibility: Ne.constraintFlags,
            avcLevelIndication: Ne.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: Me,
            pictureParameterSets: Pe,
            chromaFormat: Qe ? Ne.chromaFormatIdc : null,
            bitDepthLumaMinus8: Qe ? Ne.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: Qe ? Ne.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: Qe ? Be : null
          }
        } catch (Me) {
          return Ee.d._error("Error building AVC Decoder Configuration Record:", Me), null
        }
      },
      Se = ee => {
        const Me = [];
        Me.push(ee.configurationVersion), Me.push(ee.avcProfileIndication), Me.push(ee.profileCompatibility), Me.push(ee.avcLevelIndication), Me.push(252 | 3 & ee.lengthSizeMinusOne), Me.push(224 | 31 & ee.sequenceParameterSets.length);
        for (const Pe of ee.sequenceParameterSets) {
          const ee = Pe.byteLength;
          Me.push(ee >> 8), Me.push(255 & ee);
          for (let Be = 0; Be < ee; Be++) Me.push(Pe[Be])
        }
        Me.push(ee.pictureParameterSets.length);
        for (const Pe of ee.pictureParameterSets) {
          const ee = Pe.byteLength;
          Me.push(ee >> 8), Me.push(255 & ee);
          for (let Be = 0; Be < ee; Be++) Me.push(Pe[Be])
        }
        if ((100 === ee.avcProfileIndication || 110 === ee.avcProfileIndication || 122 === ee.avcProfileIndication || 144 === ee.avcProfileIndication) && null !== ee.chromaFormat) {
          (0, fe.N)(null !== ee.bitDepthLumaMinus8), (0, fe.N)(null !== ee.bitDepthChromaMinus8), (0, fe.N)(null !== ee.sequenceParameterSetExt), Me.push(252 | 3 & ee.chromaFormat), Me.push(248 | 7 & ee.bitDepthLumaMinus8), Me.push(248 | 7 & ee.bitDepthChromaMinus8), Me.push(ee.sequenceParameterSetExt.length);
          for (const Pe of ee.sequenceParameterSetExt) {
            const ee = Pe.byteLength;
            Me.push(ee >> 8), Me.push(255 & ee);
            for (let Be = 0; Be < ee; Be++) Me.push(Pe[Be])
          }
        }
        return new Uint8Array(Me)
      },
      re = ee => {
        try {
          const Me = (0, fe.ud)(ee);
          let Pe = 0;
          const Be = Me.getUint8(Pe++),
            Ee = Me.getUint8(Pe++),
            Ne = Me.getUint8(Pe++),
            Qe = Me.getUint8(Pe++),
            Fe = 3 & Me.getUint8(Pe++),
            ge = 31 & Me.getUint8(Pe++),
            Ue = [];
          for (let fe = 0; fe < ge; fe++) {
            const Be = Me.getUint16(Pe, !1);
            Pe += 2, Ue.push(ee.subarray(Pe, Pe + Be)), Pe += Be
          }
          const Ke = Me.getUint8(Pe++),
            ke = [];
          for (let fe = 0; fe < Ke; fe++) {
            const Be = Me.getUint16(Pe, !1);
            Pe += 2, ke.push(ee.subarray(Pe, Pe + Be)), Pe += Be
          }
          const ie = {
            configurationVersion: Be,
            avcProfileIndication: Ee,
            profileCompatibility: Ne,
            avcLevelIndication: Qe,
            lengthSizeMinusOne: Fe,
            sequenceParameterSets: Ue,
            pictureParameterSets: ke,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === Ee || 110 === Ee || 122 === Ee || 144 === Ee) && Pe + 4 <= ee.length) {
            const Be = 3 & Me.getUint8(Pe++),
              fe = 7 & Me.getUint8(Pe++),
              Ee = 7 & Me.getUint8(Pe++),
              Ne = Me.getUint8(Pe++);
            ie.chromaFormat = Be, ie.bitDepthLumaMinus8 = fe, ie.bitDepthChromaMinus8 = Ee;
            const Qe = [];
            for (let Fe = 0; Fe < Ne; Fe++) {
              const Be = Me.getUint16(Pe, !1);
              Pe += 2, Qe.push(ee.subarray(Pe, Pe + Be)), Pe += Be
            }
            ie.sequenceParameterSetExt = Qe
          }
          return ie
        } catch (Me) {
          return Ee.d._error("Error deserializing AVC Decoder Configuration Record:", Me), null
        }
      },
      Ie = {
        1: {
          num: 1,
          den: 1
        },
        2: {
          num: 12,
          den: 11
        },
        3: {
          num: 10,
          den: 11
        },
        4: {
          num: 16,
          den: 11
        },
        5: {
          num: 40,
          den: 33
        },
        6: {
          num: 24,
          den: 11
        },
        7: {
          num: 20,
          den: 11
        },
        8: {
          num: 32,
          den: 11
        },
        9: {
          num: 80,
          den: 33
        },
        10: {
          num: 18,
          den: 11
        },
        11: {
          num: 15,
          den: 11
        },
        12: {
          num: 64,
          den: 33
        },
        13: {
          num: 160,
          den: 99
        },
        14: {
          num: 4,
          den: 3
        },
        15: {
          num: 3,
          den: 2
        },
        16: {
          num: 2,
          den: 1
        }
      },
      De = ee => {
        try {
          const Me = me(ee),
            Pe = new Ue.b(Me);
          Pe.skipBits(1), Pe.skipBits(2);
          if (7 !== Pe.readBits(5)) return null;
          const Ee = Pe.readAlignedByte(),
            Ne = Pe.readAlignedByte(),
            Qe = Pe.readAlignedByte();
          (0, fe.Lc)(Pe);
          let Fe = 1,
            ge = 0,
            Ke = 0,
            ke = 0;
          if (100 === Ee || 110 === Ee || 122 === Ee || 244 === Ee || 44 === Ee || 83 === Ee || 86 === Ee || 118 === Ee || 128 === Ee) {
            Fe = (0, fe.Lc)(Pe), 3 === Fe && (ke = Pe.readBits(1)), ge = (0, fe.Lc)(Pe), Ke = (0, fe.Lc)(Pe), Pe.skipBits(1);
            if (Pe.readBits(1))
              for (let ee = 0; ee < (3 !== Fe ? 8 : 12); ee++) {
                if (Pe.readBits(1)) {
                  const Me = ee < 6 ? 16 : 64;
                  let Be = 8,
                    Ee = 8;
                  for (let ee = 0; ee < Me; ee++) {
                    if (0 !== Ee) {
                      Ee = (Be + (0, fe.Pc)(Pe) + 256) % 256
                    }
                    Be = 0 === Ee ? Be : Ee
                  }
                }
              }
          }(0, fe.Lc)(Pe);
          const ie = (0, fe.Lc)(Pe);
          if (0 === ie)(0, fe.Lc)(Pe);
          else if (1 === ie) {
            Pe.skipBits(1), (0, fe.Pc)(Pe), (0, fe.Pc)(Pe);
            const ee = (0, fe.Lc)(Pe);
            for (let Me = 0; Me < ee; Me++)(0, fe.Pc)(Pe)
          }(0, fe.Lc)(Pe), Pe.skipBits(1);
          const de = (0, fe.Lc)(Pe),
            Oe = (0, fe.Lc)(Pe),
            Re = 16 * (de + 1),
            ue = 16 * (Oe + 1);
          let Ze = Re,
            Se = ue;
          const re = Pe.readBits(1);
          re || Pe.skipBits(1), Pe.skipBits(1);
          if (Pe.readBits(1)) {
            const ee = (0, fe.Lc)(Pe),
              Me = (0, fe.Lc)(Pe),
              Be = (0, fe.Lc)(Pe),
              Ee = (0, fe.Lc)(Pe);
            let Ne, Qe;
            if (0 === (0 === ke ? Fe : 0)) Ne = 1, Qe = 2 - re;
            else {
              Ne = 3 === Fe ? 1 : 2, Qe = (1 === Fe ? 2 : 1) * (2 - re)
            }
            Ze -= Ne * (ee + Me), Se -= Qe * (Be + Ee)
          }
          let De = 2,
            ve = 2,
            ne = 2,
            Ae = 0,
            ae = {
              num: 1,
              den: 1
            },
            oe = null,
            we = null,
            Je = null,
            Xe = null;
          const le = Pe.pos;
          if (Pe.readBits(1)) {
            if (Pe.readBits(1)) {
              const ee = Pe.readBits(8);
              if (255 === ee) ae = {
                num: Pe.readBits(16),
                den: Pe.readBits(16)
              };
              else {
                const Me = Ie[ee];
                Me && (ae = Me)
              }
            }
            Pe.readBits(1) && Pe.skipBits(1);
            if (Pe.readBits(1)) {
              Pe.skipBits(3), Ae = Pe.readBits(1);
              Pe.readBits(1) && (De = Pe.readBits(8), ve = Pe.readBits(8), ne = Pe.readBits(8))
            }
            Pe.readBits(1) && ((0, fe.Lc)(Pe), (0, fe.Lc)(Pe));
            Pe.readBits(1) && (Pe.skipBits(32), Pe.skipBits(32), Pe.skipBits(1));
            const ee = Pe.readBits(1);
            ee && be(Pe);
            const Me = Pe.readBits(1);
            Me && be(Pe), (ee || Me) && Pe.skipBits(1), Pe.skipBits(1), Je = Pe.pos, Xe = Pe.readBits(1), Xe && (Pe.skipBits(1), (0, fe.Lc)(Pe), (0, fe.Lc)(Pe), (0, fe.Lc)(Pe), (0, fe.Lc)(Pe), oe = (0, fe.Lc)(Pe), we = (0, fe.Lc)(Pe))
          }
          if (null === oe) {
            (0, fe.N)(null === we);
            if (44 !== Ee && 86 !== Ee && 100 !== Ee && 110 !== Ee && 122 !== Ee && 244 !== Ee || !(16 & Ne)) {
              const ee = de + 1,
                Me = (2 - re) * (Oe + 1),
                Pe = Be.h.find((ee => ee.level >= Qe)) ?? (0, fe.mc)(Be.h),
                Ee = Math.min(Math.floor(Pe.maxDpbMbs / (ee * Me)), 16);
              oe = Ee, we = Ee
            } else oe = 0, we = 0
          }
          return (0, fe.N)(null !== we), {
            emulationUnpreventedBytes: Me,
            profileIdc: Ee,
            constraintFlags: Ne,
            levelIdc: Qe,
            frameMbsOnlyFlag: re,
            chromaFormatIdc: Fe,
            bitDepthLumaMinus8: ge,
            bitDepthChromaMinus8: Ke,
            codedWidth: Re,
            codedHeight: ue,
            displayWidth: Ze,
            displayHeight: Se,
            pixelAspectRatio: ae,
            colourPrimaries: De,
            matrixCoefficients: ne,
            transferCharacteristics: ve,
            fullRangeFlag: Ae,
            numReorderFrames: oe,
            maxDecFrameBuffering: we,
            vuiParametersFlagBitOffset: le,
            bitstreamRestrictionFlagBitOffset: Je,
            bitstreamRestrictionFlag: Xe
          }
        } catch (Me) {
          return Ee.d._error("Error parsing AVC SPS:", Me), null
        }
      },
      be = ee => {
        const Me = (0, fe.Lc)(ee);
        ee.skipBits(4), ee.skipBits(4);
        for (let Pe = 0; Pe <= Me; Pe++)(0, fe.Lc)(ee), (0, fe.Lc)(ee), ee.skipBits(1);
        ee.skipBits(5), ee.skipBits(5), ee.skipBits(5), ee.skipBits(5)
      },
      ve = (ee, Me) => {
        if (Me.description) {
          const Pe = 3 & (0, fe.vd)(Me.description)[21];
          return ie(ee, Pe + 1)
        }
        return ke(ee)
      },
      ne = ee => ee >> 1 & 63,
      Ae = ee => {
        try {
          const Me = [],
            Pe = [],
            Be = [],
            Ne = [];
          for (const fe of ke(ee)) {
            const Ee = ee.subarray(fe.offset, fe.offset + fe.length),
              Qe = ne(Ee[0]);
            Qe === ge.VPS_NUT ? Me.push(Ee) : Qe === ge.SPS_NUT ? Pe.push(Ee) : Qe === ge.PPS_NUT ? Be.push(Ee) : Qe !== ge.PREFIX_SEI_NUT && Qe !== ge.SUFFIX_SEI_NUT || Ne.push(Ee)
          }
          if (0 === Pe.length || 0 === Be.length) return null;
          const Qe = (ee => {
            try {
              const Me = new Ue.b(me(ee));
              Me.skipBits(16), Me.readBits(4);
              const Pe = Me.readBits(3),
                Be = Me.readBits(1),
                {
                  general_profile_space: Ee,
                  general_tier_flag: Ne,
                  general_profile_idc: Qe,
                  general_profile_compatibility_flags: Fe,
                  general_constraint_indicator_flags: ge,
                  general_level_idc: Ke
                } = ae(Me, Pe);
              (0, fe.Lc)(Me);
              const ke = (0, fe.Lc)(Me);
              let ie = 0;
              3 === ke && (ie = Me.readBits(1));
              const de = (0, fe.Lc)(Me),
                Oe = (0, fe.Lc)(Me);
              let Re = de,
                ue = Oe;
              if (Me.readBits(1)) {
                const ee = (0, fe.Lc)(Me),
                  Pe = (0, fe.Lc)(Me),
                  Be = (0, fe.Lc)(Me),
                  Ee = (0, fe.Lc)(Me);
                let Ne = 1,
                  Qe = 1;
                const Fe = 0 === ie ? ke : 0;
                1 === Fe ? (Ne = 2, Qe = 2) : 2 === Fe && (Ne = 2, Qe = 1), Re -= (ee + Pe) * Ne, ue -= (Be + Ee) * Qe
              }
              const Ze = (0, fe.Lc)(Me),
                Se = (0, fe.Lc)(Me);
              (0, fe.Lc)(Me);
              const re = Me.readBits(1);
              let Ie = 0;
              for (let ee = re ? 0 : Pe; ee <= Pe; ee++)(0, fe.Lc)(Me), Ie = (0, fe.Lc)(Me), (0, fe.Lc)(Me);
              (0, fe.Lc)(Me), (0, fe.Lc)(Me), (0, fe.Lc)(Me), (0, fe.Lc)(Me), (0, fe.Lc)(Me), (0, fe.Lc)(Me), Me.readBits(1) && Me.readBits(1) && oe(Me), Me.skipBits(1), Me.skipBits(1), Me.readBits(1) && (Me.skipBits(4), Me.skipBits(4), (0, fe.Lc)(Me), (0, fe.Lc)(Me), Me.skipBits(1));
              const De = (0, fe.Lc)(Me);
              if (we(Me, De), Me.readBits(1)) {
                const ee = (0, fe.Lc)(Me);
                for (let Pe = 0; Pe < ee; Pe++)(0, fe.Lc)(Me), Me.skipBits(1)
              }
              Me.skipBits(1), Me.skipBits(1);
              let be = 2,
                ve = 2,
                ne = 2,
                Ae = 0,
                Je = 0,
                le = {
                  num: 1,
                  den: 1
                };
              if (Me.readBits(1)) {
                const ee = Xe(Me, Pe);
                le = ee.pixelAspectRatio, be = ee.colourPrimaries, ve = ee.transferCharacteristics, ne = ee.matrixCoefficients, Ae = ee.fullRangeFlag, Je = ee.minSpatialSegmentationIdc
              }
              return {
                displayWidth: Re,
                displayHeight: ue,
                pixelAspectRatio: le,
                colourPrimaries: be,
                transferCharacteristics: ve,
                matrixCoefficients: ne,
                fullRangeFlag: Ae,
                maxDecFrameBuffering: Ie + 1,
                spsMaxSubLayersMinus1: Pe,
                spsTemporalIdNestingFlag: Be,
                generalProfileSpace: Ee,
                generalTierFlag: Ne,
                generalProfileIdc: Qe,
                generalProfileCompatibilityFlags: Fe,
                generalConstraintIndicatorFlags: ge,
                generalLevelIdc: Ke,
                chromaFormatIdc: ke,
                bitDepthLumaMinus8: Ze,
                bitDepthChromaMinus8: Se,
                minSpatialSegmentationIdc: Je
              }
            } catch (Me) {
              return Ee.d._error("Error parsing HEVC SPS:", Me), null
            }
          })(Pe[0]);
          if (!Qe) return null;
          let Fe = 0;
          if (Be.length > 0) {
            const ee = Be[0],
              Me = new Ue.b(me(ee));
            Me.skipBits(16), (0, fe.Lc)(Me), (0, fe.Lc)(Me), Me.skipBits(1), Me.skipBits(1), Me.skipBits(3), Me.skipBits(1), Me.skipBits(1), (0, fe.Lc)(Me), (0, fe.Lc)(Me), (0, fe.Pc)(Me), Me.skipBits(1), Me.skipBits(1), Me.readBits(1) && (0, fe.Lc)(Me), (0, fe.Pc)(Me), (0, fe.Pc)(Me), Me.skipBits(1), Me.skipBits(1), Me.skipBits(1), Me.skipBits(1);
            const Pe = Me.readBits(1),
              Ee = Me.readBits(1);
            Fe = Pe || Ee ? Pe && !Ee ? 2 : !Pe && Ee ? 3 : 0 : 0
          }
          const Ke = [...Me.length ? [{
            arrayCompleteness: 1,
            nalUnitType: ge.VPS_NUT,
            nalUnits: Me
          }] : [], ...Pe.length ? [{
            arrayCompleteness: 1,
            nalUnitType: ge.SPS_NUT,
            nalUnits: Pe
          }] : [], ...Be.length ? [{
            arrayCompleteness: 1,
            nalUnitType: ge.PPS_NUT,
            nalUnits: Be
          }] : [], ...Ne.length ? [{
            arrayCompleteness: 1,
            nalUnitType: ne(Ne[0][0]),
            nalUnits: Ne
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: Qe.generalProfileSpace,
            generalTierFlag: Qe.generalTierFlag,
            generalProfileIdc: Qe.generalProfileIdc,
            generalProfileCompatibilityFlags: Qe.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: Qe.generalConstraintIndicatorFlags,
            generalLevelIdc: Qe.generalLevelIdc,
            minSpatialSegmentationIdc: Qe.minSpatialSegmentationIdc,
            parallelismType: Fe,
            chromaFormatIdc: Qe.chromaFormatIdc,
            bitDepthLumaMinus8: Qe.bitDepthLumaMinus8,
            bitDepthChromaMinus8: Qe.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: Qe.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: Qe.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: Ke
          }
        } catch (Me) {
          return Ee.d._error("Error building HEVC Decoder Configuration Record:", Me), null
        }
      },
      ae = (ee, Me) => {
        const Pe = ee.readBits(2),
          Be = ee.readBits(1),
          fe = ee.readBits(5);
        let Ee = 0;
        for (let Ue = 0; Ue < 32; Ue++) Ee = Ee << 1 | ee.readBits(1);
        const Ne = new Uint8Array(6);
        for (let Ue = 0; Ue < 6; Ue++) Ne[Ue] = ee.readBits(8);
        const Qe = ee.readBits(8),
          Fe = [],
          ge = [];
        for (let Ue = 0; Ue < Me; Ue++) Fe.push(ee.readBits(1)), ge.push(ee.readBits(1));
        if (Me > 0)
          for (let Ue = Me; Ue < 8; Ue++) ee.skipBits(2);
        for (let Ue = 0; Ue < Me; Ue++) Fe[Ue] && ee.skipBits(88), ge[Ue] && ee.skipBits(8);
        return {
          general_profile_space: Pe,
          general_tier_flag: Be,
          general_profile_idc: fe,
          general_profile_compatibility_flags: Ee,
          general_constraint_indicator_flags: Ne,
          general_level_idc: Qe
        }
      },
      oe = ee => {
        for (let Me = 0; Me < 4; Me++)
          for (let Pe = 0; Pe < (3 === Me ? 2 : 6); Pe++) {
            if (ee.readBits(1)) {
              const Pe = Math.min(64, 1 << 4 + (Me << 1));
              Me > 1 && (0, fe.Pc)(ee);
              for (let Me = 0; Me < Pe; Me++)(0, fe.Pc)(ee)
            } else(0, fe.Lc)(ee)
          }
      },
      we = (ee, Me) => {
        const Pe = [];
        for (let Be = 0; Be < Me; Be++) Pe[Be] = Je(ee, Be, Me, Pe)
      },
      Je = (ee, Me, Pe, Be) => {
        let Ee = 0,
          Ne = 0,
          Qe = 0;
        if (0 !== Me && (Ne = ee.readBits(1)), Ne) {
          if (Me === Pe) {
            Qe = Me - ((0, fe.Lc)(ee) + 1)
          } else Qe = Me - 1;
          ee.readBits(1), (0, fe.Lc)(ee);
          const Ne = Be[Qe] ?? 0;
          for (let Me = 0; Me <= Ne; Me++) {
            ee.readBits(1) || ee.readBits(1)
          }
          Ee = Be[Qe]
        } else {
          const Me = (0, fe.Lc)(ee),
            Pe = (0, fe.Lc)(ee);
          for (let Be = 0; Be < Me; Be++)(0, fe.Lc)(ee), ee.readBits(1);
          for (let Be = 0; Be < Pe; Be++)(0, fe.Lc)(ee), ee.readBits(1);
          Ee = Me + Pe
        }
        return Ee
      },
      Xe = (ee, Me) => {
        let Pe = 2,
          Be = 2,
          Ee = 2,
          Ne = 0,
          Qe = 0,
          Fe = {
            num: 1,
            den: 1
          };
        if (ee.readBits(1)) {
          const Me = ee.readBits(8);
          if (255 === Me) Fe = {
            num: ee.readBits(16),
            den: ee.readBits(16)
          };
          else {
            const ee = Ie[Me];
            ee && (Fe = ee)
          }
        }
        return ee.readBits(1) && ee.readBits(1), ee.readBits(1) && (ee.readBits(3), Ne = ee.readBits(1), ee.readBits(1) && (Pe = ee.readBits(8), Be = ee.readBits(8), Ee = ee.readBits(8))), ee.readBits(1) && ((0, fe.Lc)(ee), (0, fe.Lc)(ee)), ee.readBits(1), ee.readBits(1), ee.readBits(1), ee.readBits(1) && ((0, fe.Lc)(ee), (0, fe.Lc)(ee), (0, fe.Lc)(ee), (0, fe.Lc)(ee)), ee.readBits(1) && (ee.readBits(32), ee.readBits(32), ee.readBits(1) && (0, fe.Lc)(ee), ee.readBits(1) && le(ee, !0, Me)), ee.readBits(1) && (ee.readBits(1), ee.readBits(1), ee.readBits(1), Qe = (0, fe.Lc)(ee), (0, fe.Lc)(ee), (0, fe.Lc)(ee), (0, fe.Lc)(ee), (0, fe.Lc)(ee)), {
          pixelAspectRatio: Fe,
          colourPrimaries: Pe,
          transferCharacteristics: Be,
          matrixCoefficients: Ee,
          fullRangeFlag: Ne,
          minSpatialSegmentationIdc: Qe
        }
      },
      le = (ee, Me, Pe) => {
        let Be = !1,
          Ee = !1,
          Ne = !1;
        Me && (Be = 1 === ee.readBits(1), Ee = 1 === ee.readBits(1), (Be || Ee) && (Ne = 1 === ee.readBits(1), Ne && (ee.readBits(8), ee.readBits(5), ee.readBits(1), ee.readBits(5)), ee.readBits(4), ee.readBits(4), Ne && ee.readBits(4), ee.readBits(5), ee.readBits(5), ee.readBits(5)));
        for (let Qe = 0; Qe <= Pe; Qe++) {
          let Me = !0;
          1 === ee.readBits(1) || (Me = 1 === ee.readBits(1));
          let Pe = !1;
          Me ? (0, fe.Lc)(ee) : Pe = 1 === ee.readBits(1);
          let Qe = 1;
          if (!Pe) {
            Qe = (0, fe.Lc)(ee) + 1
          }
          Be && Ge(ee, Qe, Ne), Ee && Ge(ee, Qe, Ne)
        }
      },
      Ge = (ee, Me, Pe) => {
        for (let Be = 0; Be < Me; Be++)(0, fe.Lc)(ee), (0, fe.Lc)(ee), Pe && ((0, fe.Lc)(ee), (0, fe.Lc)(ee)), ee.readBits(1)
      },
      Ve = ee => {
        const Me = [];
        Me.push(ee.configurationVersion), Me.push((3 & ee.generalProfileSpace) << 6 | (1 & ee.generalTierFlag) << 5 | 31 & ee.generalProfileIdc), Me.push(ee.generalProfileCompatibilityFlags >>> 24 & 255), Me.push(ee.generalProfileCompatibilityFlags >>> 16 & 255), Me.push(ee.generalProfileCompatibilityFlags >>> 8 & 255), Me.push(255 & ee.generalProfileCompatibilityFlags), Me.push(...ee.generalConstraintIndicatorFlags), Me.push(255 & ee.generalLevelIdc), Me.push(240 | ee.minSpatialSegmentationIdc >> 8 & 15), Me.push(255 & ee.minSpatialSegmentationIdc), Me.push(252 | 3 & ee.parallelismType), Me.push(252 | 3 & ee.chromaFormatIdc), Me.push(248 | 7 & ee.bitDepthLumaMinus8), Me.push(248 | 7 & ee.bitDepthChromaMinus8), Me.push(ee.avgFrameRate >> 8 & 255), Me.push(255 & ee.avgFrameRate), Me.push((3 & ee.constantFrameRate) << 6 | (7 & ee.numTemporalLayers) << 3 | (1 & ee.temporalIdNested) << 2 | 3 & ee.lengthSizeMinusOne), Me.push(255 & ee.arrays.length);
        for (const Pe of ee.arrays) {
          Me.push((1 & Pe.arrayCompleteness) << 7 | 63 & Pe.nalUnitType), Me.push(Pe.nalUnits.length >> 8 & 255), Me.push(255 & Pe.nalUnits.length);
          for (const ee of Pe.nalUnits) {
            Me.push(ee.length >> 8 & 255), Me.push(255 & ee.length);
            for (let Pe = 0; Pe < ee.length; Pe++) Me.push(ee[Pe])
          }
        }
        return new Uint8Array(Me)
      },
      ye = ee => {
        try {
          const Me = (0, fe.ud)(ee);
          let Pe = 0;
          const Be = Me.getUint8(Pe++),
            Ee = Me.getUint8(Pe++),
            Ne = Ee >> 6 & 3,
            Qe = Ee >> 5 & 1,
            Fe = 31 & Ee,
            ge = Me.getUint32(Pe, !1);
          Pe += 4;
          const Ue = ee.subarray(Pe, Pe + 6);
          Pe += 6;
          const Ke = Me.getUint8(Pe++),
            ke = (15 & Me.getUint8(Pe++)) << 8 | Me.getUint8(Pe++),
            ie = 3 & Me.getUint8(Pe++),
            de = 3 & Me.getUint8(Pe++),
            me = 7 & Me.getUint8(Pe++),
            Oe = 7 & Me.getUint8(Pe++),
            Re = Me.getUint16(Pe, !1);
          Pe += 2;
          const ue = Me.getUint8(Pe++),
            Ze = ue >> 6 & 3,
            Se = ue >> 3 & 7,
            re = ue >> 2 & 1,
            Ie = 3 & ue,
            De = Me.getUint8(Pe++),
            be = [];
          for (let fe = 0; fe < De; fe++) {
            const Be = Me.getUint8(Pe++),
              fe = Be >> 7 & 1,
              Ee = 63 & Be,
              Ne = Me.getUint16(Pe, !1);
            Pe += 2;
            const Qe = [];
            for (let Fe = 0; Fe < Ne; Fe++) {
              const Be = Me.getUint16(Pe, !1);
              Pe += 2, Qe.push(ee.subarray(Pe, Pe + Be)), Pe += Be
            }
            be.push({
              arrayCompleteness: fe,
              nalUnitType: Ee,
              nalUnits: Qe
            })
          }
          return {
            configurationVersion: Be,
            generalProfileSpace: Ne,
            generalTierFlag: Qe,
            generalProfileIdc: Fe,
            generalProfileCompatibilityFlags: ge,
            generalConstraintIndicatorFlags: Ue,
            generalLevelIdc: Ke,
            minSpatialSegmentationIdc: ke,
            parallelismType: ie,
            chromaFormatIdc: de,
            bitDepthLumaMinus8: me,
            bitDepthChromaMinus8: Oe,
            avgFrameRate: Re,
            constantFrameRate: Ze,
            numTemporalLayers: Se,
            temporalIdNested: re,
            lengthSizeMinusOne: Ie,
            arrays: be
          }
        } catch (Me) {
          return Ee.d._error("Error deserializing HEVC Decoder Configuration Record:", Me), null
        }
      };
    var Le;
    ! function(ee) {
      ee[ee.audAllowed = 0] = "audAllowed", ee[ee.beforeFirstVcl = 1] = "beforeFirstVcl", ee[ee.afterFirstVcl = 2] = "afterFirstVcl", ee[ee.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", ee[ee.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(Le || (Le = {}));
    const Ce = {
        1: {
          colourPrimaries: 5,
          transferCharacteristics: 6,
          matrixCoefficients: 5
        },
        2: {
          colourPrimaries: 1,
          transferCharacteristics: 1,
          matrixCoefficients: 1
        },
        3: {
          colourPrimaries: 6,
          transferCharacteristics: 6,
          matrixCoefficients: 6
        },
        4: {
          colourPrimaries: 7,
          transferCharacteristics: 7,
          matrixCoefficients: 7
        },
        5: {
          colourPrimaries: 9,
          transferCharacteristics: 14,
          matrixCoefficients: 9
        },
        7: {
          colourPrimaries: 1,
          transferCharacteristics: 13,
          matrixCoefficients: 0
        }
      },
      We = ee => {
        const Me = new Ue.b(ee);
        if (2 !== Me.readBits(2)) return null;
        const Pe = Me.readBits(1),
          Ee = (Me.readBits(1) << 1) + Pe;
        3 === Ee && Me.skipBits(1);
        if (1 === Me.readBits(1)) return null;
        if (0 !== Me.readBits(1)) return null;
        Me.skipBits(2);
        if (4817730 !== Me.readBits(24)) return null;
        let Ne = 8;
        if (Ee >= 2) {
          Ne = Me.readBits(1) ? 12 : 10
        }
        const Qe = Me.readBits(3);
        let Fe = 0,
          ge = 0;
        if (7 !== Qe) {
          if (ge = Me.readBits(1), 1 === Ee || 3 === Ee) {
            const ee = Me.readBits(1),
              Pe = Me.readBits(1);
            Fe = ee || Pe ? ee && !Pe ? 2 : 1 : 3, Me.skipBits(1)
          } else Fe = 1
        } else Fe = 3, ge = 1;
        const Ke = (Me.readBits(16) + 1) * (Me.readBits(16) + 1);
        let ke = (0, fe.mc)(Be.y).level;
        for (const fe of Be.y)
          if (Ke <= fe.maxPictureSize) {
            ke = fe.level;
            break
          } const ie = Ce[Qe];
        return {
          profile: Ee,
          level: ke,
          bitDepth: Ne,
          chromaSubsampling: Fe,
          videoFullRangeFlag: ge,
          colourPrimaries: ie?.colourPrimaries ?? 2,
          transferCharacteristics: ie?.transferCharacteristics ?? 2,
          matrixCoefficients: ie?.matrixCoefficients ?? 2
        }
      },
      Ye = function*(ee) {
        const Me = new Ue.b(ee),
          Pe = () => {
            let ee = 0;
            for (let Pe = 0; Pe < 8; Pe++) {
              const Be = Me.readAlignedByte();
              if (ee += (127 & Be) * 2 ** (7 * Pe), !(128 & Be)) break;
              if (7 === Pe && 128 & Be) return null
            }
            return ee > 2 ** 32 - 1 ? null : ee
          };
        for (; Me.getBitsLeft() >= 8;) {
          Me.skipBits(1);
          const Be = Me.readBits(4),
            Ee = Me.readBits(1),
            Ne = Me.readBits(1);
          let Qe;
          if (Me.skipBits(1), Ee && Me.skipBits(8), Ne) {
            const ee = Pe();
            if (null === ee) return;
            Qe = ee
          } else Qe = Math.floor(Me.getBitsLeft() / 8);
          (0, fe.N)(Me.pos % 8 === 0), yield {
            type: Be,
            data: ee.subarray(Me.pos / 8, Me.pos / 8 + Qe)
          }, Me.skipBits(8 * Qe)
        }
      },
      Te = ee => {
        for (const {
            type: Me,
            data: Pe
          }
          of Ye(ee)) {
          if (1 !== Me) continue;
          const ee = new Ue.b(Pe),
            Be = ee.readBits(3),
            fe = (ee.readBits(1), ee.readBits(1));
          let Ee = 0,
            Ne = 0,
            Qe = 0;
          if (fe) Ee = ee.readBits(5);
          else {
            let Me = 0;
            if (ee.readBits(1)) {
              ee.skipBits(32), ee.skipBits(32);
              if (ee.readBits(1)) {
                let Me = 0;
                for (; Me < 32 && !ee.readBits(1);) Me++;
                Me < 32 && ee.skipBits(Me)
              }
              Me = ee.readBits(1), Me && (Qe = ee.readBits(5), ee.skipBits(32), ee.skipBits(5), ee.skipBits(5))
            }
            const Pe = ee.readBits(1),
              Be = ee.readBits(5);
            for (let fe = 0; fe <= Be; fe++) {
              ee.skipBits(12);
              const Be = ee.readBits(5);
              if (0 === fe && (Ee = Be), Be > 7) {
                const Me = ee.readBits(1);
                0 === fe && (Ne = Me)
              }
              if (Me) {
                if (ee.readBits(1)) {
                  const Me = Qe + 1;
                  ee.skipBits(Me), ee.skipBits(Me), ee.skipBits(1)
                }
              }
              if (Pe) {
                ee.readBits(1) && ee.skipBits(4)
              }
            }
          }
          const Fe = ee.readBits(4),
            ge = ee.readBits(4),
            Ke = Fe + 1;
          ee.skipBits(Ke);
          const ke = ge + 1;
          ee.skipBits(ke);
          let ie = 0;
          if (ie = fe ? 0 : ee.readBits(1), ie && (ee.skipBits(4), ee.skipBits(3)), ee.skipBits(1), ee.skipBits(1), ee.skipBits(1), !fe) {
            ee.skipBits(1), ee.skipBits(1), ee.skipBits(1), ee.skipBits(1);
            const Me = ee.readBits(1);
            Me && (ee.skipBits(1), ee.skipBits(1));
            let Pe = 0;
            if (Pe = ee.readBits(1) ? 2 : ee.readBits(1), Pe > 0) {
              ee.readBits(1) || ee.skipBits(1)
            }
            Me && ee.skipBits(3)
          }
          ee.skipBits(1), ee.skipBits(1), ee.skipBits(1);
          const de = ee.readBits(1);
          let me = 8;
          if (2 === Be && de) {
            me = ee.readBits(1) ? 12 : 10
          } else Be <= 2 && (me = de ? 10 : 8);
          let Oe = 0;
          1 !== Be && (Oe = ee.readBits(1));
          let Re = 2,
            ue = 2,
            Ze = 2;
          ee.readBits(1) && (Re = ee.readBits(8), ue = ee.readBits(8), Ze = ee.readBits(8));
          let Se = 0,
            re = 1,
            Ie = 1,
            De = 0;
          return Oe ? Se = ee.readBits(1) : 1 === Re && 13 === ue && 0 === Ze ? (Se = 1, re = 0, Ie = 0) : (Se = ee.readBits(1), 0 === Be ? (re = 1, Ie = 1) : 1 === Be ? (re = 0, Ie = 0) : 12 === me ? (re = ee.readBits(1), Ie = re ? ee.readBits(1) : 0) : (re = 1, Ie = 0), re && Ie && (De = ee.readBits(2))), {
            profile: Be,
            level: Ee,
            tier: Ne,
            bitDepth: me,
            monochrome: Oe,
            chromaSubsamplingX: re,
            chromaSubsamplingY: Ie,
            chromaSamplePosition: De,
            videoFullRangeFlag: Se,
            colourPrimaries: Re,
            transferCharacteristics: ue,
            matrixCoefficients: Ze
          }
        }
        return null
      },
      xe = ee => 2 !== ee.colourPrimaries || 2 !== ee.transferCharacteristics || 2 !== ee.matrixCoefficients,
      He = ee => {
        const Me = (0, fe.ud)(ee),
          Pe = Me.getUint8(9),
          Be = Me.getUint16(10, !0),
          Ee = Me.getUint32(12, !0),
          Ne = Me.getInt16(16, !0),
          Qe = Me.getUint8(18);
        let Fe = null;
        return Qe && (Fe = ee.subarray(19, 21 + Pe)), {
          outputChannelCount: Pe,
          preSkip: Be,
          inputSampleRate: Ee,
          outputGain: Ne,
          channelMappingFamily: Qe,
          channelMappingTable: Fe
        }
      },
      qe = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      ze = ee => {
        const Me = ee[0] >> 3,
          Pe = 3 & ee[0];
        let Be;
        return Be = 0 === Pe ? 1 : 1 === Pe || 2 === Pe ? 2 : 63 & ee[1], {
          durationInSamples: qe[Me] * Be
        }
      },
      pe = ee => {
        if (ee.length < 7) throw new Error("Setup header is too short.");
        if (5 !== ee[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...ee.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const Me = ee.length,
          Pe = new Uint8Array(Me);
        for (let Ue = 0; Ue < Me; Ue++) Pe[Ue] = ee[Me - 1 - Ue];
        const Be = new Ue.b(Pe);
        let fe = 0;
        for (; Be.getBitsLeft() > 97;)
          if (1 === Be.readBits(1)) {
            fe = Be.pos;
            break
          } if (0 === fe) throw new Error("Invalid Setup header: framing bit not found.");
        let Ee = 0,
          Ne = !1,
          Qe = 0;
        for (; Be.getBitsLeft() >= 97;) {
          const ee = Be.pos,
            Me = Be.readBits(8),
            Pe = Be.readBits(16),
            fe = Be.readBits(16);
          if (Me > 63 || 0 !== Pe || 0 !== fe) {
            Be.pos = ee;
            break
          }
          if (Be.skipBits(1), Ee++, Ee > 64) break;
          Be.clone().readBits(6) + 1 === Ee && (Ne = !0, Qe = Ee)
        }
        if (!Ne) throw new Error("Invalid Setup header: mode header not found.");
        if (Qe > 63) throw new Error(`Unsupported mode count: ${Qe}.`);
        const Fe = Qe;
        Be.pos = 0, Be.skipBits(fe);
        const ge = Array(Fe).fill(0);
        for (let Ue = Fe - 1; Ue >= 0; Ue--) Be.skipBits(40), ge[Ue] = Be.readBits(1);
        return {
          modeBlockflags: ge
        }
      },
      ce = (ee, Me, Pe) => {
        switch (ee) {
          case "avc":
            for (const ee of ((ee, Me) => {
                if (Me.description) {
                  const Pe = 3 & (0, fe.vd)(Me.description)[4];
                  return ie(ee, Pe + 1)
                }
                return ke(ee)
              })(Pe, Me)) {
              const Me = Pe[ee.offset],
                Be = de(Me);
              if (Be >= Fe.NON_IDR_SLICE && Be <= Fe.SLICE_DPC) return "delta";
              if (Be === Fe.IDR) return "key";
              if (Be === Fe.SEI && !(0, fe.Eb)()) {
                const Me = Pe.subarray(ee.offset, ee.offset + ee.length),
                  Be = me(Me);
                let Ee = 1;
                do {
                  let ee = 0;
                  for (;;) {
                    const Me = Be[Ee++];
                    if (void 0 === Me) break;
                    if (ee += Me, Me < 255) break
                  }
                  let Me = 0;
                  for (;;) {
                    const ee = Be[Ee++];
                    if (void 0 === ee) break;
                    if (Me += ee, ee < 255) break
                  }
                  if (ee === 6) {
                    const ee = new Ue.b(Be);
                    ee.pos = 8 * Ee;
                    const Me = (0, fe.Lc)(ee),
                      Pe = ee.readBits(1);
                    if (0 === Me && 1 === Pe) return "key"
                  }
                  Ee += Me
                } while (Ee < Be.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const ee of ve(Pe, Me)) {
              const Me = ne(Pe[ee.offset]);
              if (Me < ge.BLA_W_LP) return "delta";
              if (Me <= ge.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & Pe[0]) ? "key" : "delta";
          case "vp9": {
            const ee = new Ue.b(Pe);
            if (2 !== ee.readBits(2)) return null;
            const Me = ee.readBits(1);
            3 === (ee.readBits(1) << 1) + Me && ee.skipBits(1);
            if (ee.readBits(1)) return null;
            return 0 === ee.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let ee = !1;
            for (const {
                type: Me,
                data: Be
              }
              of Ye(Pe))
              if (1 === Me) {
                const Me = new Ue.b(Be);
                Me.skipBits(4), ee = !!Me.readBits(1)
              } else if (3 === Me || 6 === Me || 7 === Me) {
              if (ee) return "key";
              const Me = new Ue.b(Be);
              if (Me.readBits(1)) return null;
              return 0 === Me.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, fe.J)(ee), (0, fe.N)(!1)
        }
      };
    var je;
    ! function(ee) {
      ee[ee.STREAMINFO = 0] = "STREAMINFO", ee[ee.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", ee[ee.PICTURE = 6] = "PICTURE"
    }(je || (je = {}));
    const se = (ee, Me, Pe) => {
        const Be = [ee],
          Ee = fe.nd.encode(Ke.c);
        let Ne = new Uint8Array(4 + Ee.length),
          Qe = new DataView(Ne.buffer);
        Qe.setUint32(0, Ee.length, !0), Ne.set(Ee, 4), Be.push(Ne);
        const Fe = [],
          ge = (ee, Me) => {
            const Pe = `${ee}=${Me}`,
              Ee = fe.nd.encode(Pe);
            Ne = new Uint8Array(4 + Ee.length), Qe = new DataView(Ne.buffer), Qe.setUint32(0, Ee.length, !0), Ne.set(Ee, 4), Be.push(Ne), Fe.push(ee)
          };
        for (const {
            key: Ke,
            value: me
          }
          of(0, fe.ic)(Me)) switch (Ke) {
          case "title":
            ge("TITLE", me);
            break;
          case "description":
            ge("DESCRIPTION", me);
            break;
          case "artist":
            ge("ARTIST", me);
            break;
          case "album":
            ge("ALBUM", me);
            break;
          case "albumArtist":
            ge("ALBUMARTIST", me);
            break;
          case "genre":
            ge("GENRE", me);
            break;
          case "date":
            ge("DATE", me.toISOString().slice(0, 10));
            break;
          case "comment":
            ge("COMMENT", me);
            break;
          case "lyrics":
            ge("LYRICS", me);
            break;
          case "trackNumber":
            ge("TRACKNUMBER", me.toString());
            break;
          case "tracksTotal":
            ge("TRACKTOTAL", me.toString());
            break;
          case "discNumber":
            ge("DISCNUMBER", me.toString());
            break;
          case "discsTotal":
            ge("DISCTOTAL", me.toString());
            break;
          case "beatsPerMinute":
            ge("BPM", me.toString());
            break;
          case "images":
            if (!Pe) break;
            for (const ee of me) {
              const Me = "coverFront" === ee.kind ? 3 : "coverBack" === ee.kind ? 4 : 0,
                Pe = new Uint8Array(ee.mimeType.length);
              for (let fe = 0; fe < ee.mimeType.length; fe++) Pe[fe] = ee.mimeType.charCodeAt(fe);
              const Be = fe.nd.encode(ee.description ?? ""),
                Ee = new Uint8Array(8 + Pe.length + 4 + Be.length + 16 + 4 + ee.data.length),
                Ne = (0, fe.ud)(Ee);
              Ne.setUint32(0, Me, !1), Ne.setUint32(4, Pe.length, !1), Ee.set(Pe, 8), Ne.setUint32(8 + Pe.length, Be.length, !1), Ee.set(Be, 12 + Pe.length), Ne.setUint32(28 + Pe.length + Be.length, ee.data.length, !1), Ee.set(ee.data, 32 + Pe.length + Be.length);
              ge("METADATA_BLOCK_PICTURE", (0, fe.R)(Ee))
            }
            break;
          case "raw":
            break;
          default:
            (0, fe.J)(Ke)
        }
        if (Me.raw)
          for (const fe in Me.raw) {
            const ee = Me.raw[fe] ?? Me.raw[fe.toLowerCase()];
            if ("vendor" !== fe && null != ee && !Fe.includes(fe))
              if ("string" === typeof ee) ge(fe, ee);
              else if (Array.isArray(ee)) {
              if (ee.every((ee => "string" === typeof ee)))
                for (const Me of ee) ge(fe, Me)
            }
          }
        const Ue = new Uint8Array(4);
        (0, fe.ud)(Ue).setUint32(0, Fe.length, !0), Be.splice(2, 0, Ue);
        const ke = Be.reduce(((ee, Me) => ee + Me.length), 0),
          ie = new Uint8Array(ke);
        let de = 0;
        for (const fe of Be) ie.set(fe, de), de += fe.length;
        return ie
      },
      he = ee => {
        if (ee.length < 7) return null;
        if (11 !== ee[0] || 119 !== ee[1]) return null;
        const Me = new Ue.b(ee);
        Me.skipBits(16), Me.skipBits(16);
        const Pe = Me.readBits(2);
        if (3 === Pe) return null;
        const Be = Me.readBits(6),
          fe = Me.readBits(5);
        if (fe > 8) return null;
        const Ee = Me.readBits(3),
          Ne = Me.readBits(3);
        0 !== (1 & Ne) && 1 !== Ne && Me.skipBits(2), 0 !== (4 & Ne) && Me.skipBits(2), 2 === Ne && Me.skipBits(2);
        return {
          fscod: Pe,
          bsid: fe,
          bsmod: Ee,
          acmod: Ne,
          lfeon: Me.readBits(1),
          bitRateCode: Math.floor(Be / 2)
        }
      },
      te = new Uint8Array([5, 4, 65, 67, 45, 51]),
      eM = new Uint8Array([5, 4, 69, 65, 67, 51]),
      MM = [1, 2, 3, 6],
      PM = ee => {
        if (ee.length < 6) return null;
        if (11 !== ee[0] || 119 !== ee[1]) return null;
        const Me = new Ue.b(ee);
        Me.skipBits(16);
        const Pe = Me.readBits(2);
        if (Me.skipBits(3), 0 !== Pe && 2 !== Pe) return null;
        const Be = Me.readBits(11),
          fe = Me.readBits(2);
        let Ee, Fe = 0;
        3 === fe ? (Fe = Me.readBits(2), Ee = 3) : Ee = Me.readBits(2);
        const ge = Me.readBits(3),
          Ke = Me.readBits(1),
          ke = Me.readBits(5);
        if (ke < 11 || ke > 16) return null;
        const ie = MM[Ee];
        let de;
        de = fe < 3 ? Ne[fe] / 1e3 : Qe[Fe] / 1e3;
        return {
          dataRate: Math.round((Be + 1) * de / (16 * ie)),
          substreams: [{
            fscod: fe,
            fscod2: Fe,
            bsid: ke,
            bsmod: 0,
            acmod: ge,
            lfeon: Ke,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      BM = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      fM = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      EM = [16, 16, 20, 20, 0, 24, 24, 0],
      NM = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      QM = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      FM = [32e3, 44100, 48e3, 0],
      gM = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      UM = [512, 1024, 2048, 4096],
      KM = ee => {
        const Me = kM(ee),
          Pe = (0, fe.ud)(ee);
        let Be = Me ? 4 * Math.ceil(Me.frameSize / 4) : 0,
          Ee = null;
        for (; Be + 4 <= ee.length && 1683496997 === Pe.getUint32(Be);) {
          const Me = iM(ee.subarray(Be));
          if (!Me) break;
          Ee ??= Me, Be += Me.frameSize
        }
        if (Me) return {
          frameSize: Ee ? Be : Me.frameSize,
          sampleRate: Me.sampleRate,
          numberOfChannels: Me.numberOfChannels,
          sampleCount: Me.sampleCount,
          channelLayout: Me.channelLayout,
          pcmResolution: Me.pcmResolution,
          bitRate: Me.bitRate,
          core: Me,
          hasExtensions: null !== Ee
        };
        if (!Ee?.asset) return null;
        const {
          asset: Ne
        } = Ee;
        return {
          frameSize: Be,
          sampleRate: Ne.sampleRate,
          numberOfChannels: Ne.numberOfChannels,
          sampleCount: Ne.sampleCount,
          channelLayout: Ne.channelLayout,
          pcmResolution: Ne.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      kM = ee => {
        if (ee.length < 18) return null;
        if (127 !== ee[0] || 254 !== ee[1] || 128 !== ee[2] || 1 !== ee[3]) return null;
        const Me = new Ue.b(ee);
        if (Me.skipBits(32), Me.skipBits(1), 31 !== Me.readBits(5)) return null;
        const Pe = Me.readBits(1),
          Be = Me.readBits(7) + 1;
        if (Be % 8 !== 0) return null;
        const fe = Me.readBits(14) + 1;
        if (fe < 96) return null;
        const Ee = Me.readBits(6);
        if (Ee >= NM.length) return null;
        const Ne = BM[Me.readBits(4)];
        if (0 === Ne) return null;
        const Qe = fM[Me.readBits(5)];
        if (0 !== Me.readBits(1)) return null;
        Me.skipBits(4), Me.skipBits(5);
        const Fe = Me.readBits(2);
        if (3 === Fe) return null;
        Me.skipBits(1), Pe && Me.skipBits(16), Me.skipBits(7);
        const ge = EM[Me.readBits(3)];
        if (0 === ge) return null;
        const Ke = 0 !== Fe;
        return {
          frameSize: fe,
          sampleRate: Ne,
          numberOfChannels: NM[Ee] + (Ke ? 1 : 0),
          sampleCount: 32 * Be,
          channelLayout: QM[Ee] | (Ke ? 8 : 0),
          amode: Ee,
          lfePresent: Ke,
          bitRate: Qe,
          pcmResolution: ge
        }
      },
      iM = ee => {
        if (ee.length < 10) return null;
        if (100 !== ee[0] || 88 !== ee[1] || 32 !== ee[2] || 37 !== ee[3]) return null;
        const Me = new Ue.b(ee);
        Me.skipBits(32), Me.skipBits(8);
        const Pe = Me.readBits(2),
          Be = Me.readBits(1),
          Ee = 8 + 4 * Be,
          Ne = 16 + 4 * Be;
        Me.skipBits(Ee);
        const Qe = Me.readBits(Ne) + 1,
          Fe = {
            frameSize: Qe,
            asset: null
          };
        if (!Me.readBits(1)) return Fe;
        const ge = FM[Me.readBits(2)],
          Ke = 512 * (Me.readBits(3) + 1);
        Me.readBits(1) && Me.skipBits(36);
        const ke = Me.readBits(3) + 1,
          ie = Me.readBits(3) + 1,
          de = [];
        for (let fe = 0; fe < ke; fe++) de.push(Me.readBits(Pe + 1));
        for (const Ue of de) Me.skipBits(8 * (0, fe.Dc)(Ue));
        if (Me.readBits(1)) {
          Me.skipBits(2);
          const ee = Me.readBits(2) + 1 << 2,
            Pe = Me.readBits(2) + 1;
          Me.skipBits(Pe * ee)
        }
        for (let fe = 0; fe < ie; fe++) Me.skipBits(Ne);
        Me.skipBits(9), Me.skipBits(3), Me.readBits(1) && Me.skipBits(4), Me.readBits(1) && Me.skipBits(24), Me.readBits(1) && Me.skipBits(8 * (Me.readBits(10) + 1));
        const me = Me.readBits(5) + 1,
          Oe = gM[Me.readBits(4)],
          Re = Me.readBits(8) + 1;
        let ue = 0;
        if (Me.readBits(1) && (Re > 2 && Me.skipBits(1), Re > 6 && Me.skipBits(1), Me.readBits(1))) {
          const ee = Me.readBits(2) + 1 << 2;
          ue = Me.readBits(ee)
        }
        return 0 === ge || Me.getBitsLeft() < 0 ? Fe : {
          frameSize: Qe,
          asset: {
            sampleRate: Oe,
            numberOfChannels: Re,
            sampleCount: Math.round(Ke * Oe / ge),
            channelLayout: ue,
            pcmResolution: me
          }
        }
      },
      dM = ee => {
        const Me = new Uint8Array(20),
          Pe = (0, fe.ud)(Me);
        Pe.setUint32(0, ee.sampleRate), Pe.setUint32(4, ee.bitRate), Pe.setUint32(8, ee.bitRate), Me[12] = ee.pcmResolution;
        const Be = ee.core && !ee.hasExtensions ? 1 : 0,
          Ee = new Ue.b(Me);
        return Ee.seekToByte(13), Ee.writeBits(2, Math.max(UM.indexOf(ee.sampleCount), 0)), Ee.writeBits(5, Be), Ee.writeBits(1, ee.core?.lfePresent ? 1 : 0), Ee.writeBits(6, ee.core?.amode ?? 0), Ee.writeBits(14, ee.core ? ee.core.frameSize - 1 : 0), Ee.writeBits(1, 0), Ee.writeBits(3, 0), Ee.writeBits(16, ee.channelLayout), Ee.writeBits(1, 0), Ee.writeBits(1, 0), Ee.writeBits(1, 0), Ee.writeBits(5, 0), Me
      }
  },
  42597: (ee, Me, Pe) => {
    Pe.d(Me, {
      B: () => De,
      F: () => Ze,
      I: () => Ie,
      K: () => re,
      O: () => Se,
      P: () => oe,
      R: () => ae,
      S: () => Ae,
      W: () => ne,
      X: () => Le,
      _: () => Ce,
      bb: () => Ve,
      e: () => Fe,
      h: () => Ue,
      j: () => Qe,
      l: () => be,
      p: () => Ne,
      s: () => ge,
      w: () => Ee,
      y: () => ke
    });
    var Be = Pe(42605),
      fe = Pe(42571);
    const Ee = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      Ne = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      Qe = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      Fe = [...Qe, ...Ne],
      ge = ["webvtt"],
      Ue = [{
        maxMacroblocks: 99,
        maxBitrate: 64e3,
        maxDpbMbs: 396,
        level: 10
      }, {
        maxMacroblocks: 396,
        maxBitrate: 192e3,
        maxDpbMbs: 900,
        level: 11
      }, {
        maxMacroblocks: 396,
        maxBitrate: 384e3,
        maxDpbMbs: 2376,
        level: 12
      }, {
        maxMacroblocks: 396,
        maxBitrate: 768e3,
        maxDpbMbs: 2376,
        level: 13
      }, {
        maxMacroblocks: 396,
        maxBitrate: 2e6,
        maxDpbMbs: 2376,
        level: 20
      }, {
        maxMacroblocks: 792,
        maxBitrate: 4e6,
        maxDpbMbs: 4752,
        level: 21
      }, {
        maxMacroblocks: 1620,
        maxBitrate: 4e6,
        maxDpbMbs: 8100,
        level: 22
      }, {
        maxMacroblocks: 1620,
        maxBitrate: 1e7,
        maxDpbMbs: 8100,
        level: 30
      }, {
        maxMacroblocks: 3600,
        maxBitrate: 14e6,
        maxDpbMbs: 18e3,
        level: 31
      }, {
        maxMacroblocks: 5120,
        maxBitrate: 2e7,
        maxDpbMbs: 20480,
        level: 32
      }, {
        maxMacroblocks: 8192,
        maxBitrate: 2e7,
        maxDpbMbs: 32768,
        level: 40
      }, {
        maxMacroblocks: 8192,
        maxBitrate: 5e7,
        maxDpbMbs: 32768,
        level: 41
      }, {
        maxMacroblocks: 8704,
        maxBitrate: 5e7,
        maxDpbMbs: 34816,
        level: 42
      }, {
        maxMacroblocks: 22080,
        maxBitrate: 135e6,
        maxDpbMbs: 110400,
        level: 50
      }, {
        maxMacroblocks: 36864,
        maxBitrate: 24e7,
        maxDpbMbs: 184320,
        level: 51
      }, {
        maxMacroblocks: 36864,
        maxBitrate: 24e7,
        maxDpbMbs: 184320,
        level: 52
      }, {
        maxMacroblocks: 139264,
        maxBitrate: 24e7,
        maxDpbMbs: 696320,
        level: 60
      }, {
        maxMacroblocks: 139264,
        maxBitrate: 48e7,
        maxDpbMbs: 696320,
        level: 61
      }, {
        maxMacroblocks: 139264,
        maxBitrate: 8e8,
        maxDpbMbs: 696320,
        level: 62
      }],
      Ke = [{
        maxPictureSize: 36864,
        maxBitrate: 128e3,
        tier: "L",
        level: 30
      }, {
        maxPictureSize: 122880,
        maxBitrate: 15e5,
        tier: "L",
        level: 60
      }, {
        maxPictureSize: 245760,
        maxBitrate: 3e6,
        tier: "L",
        level: 63
      }, {
        maxPictureSize: 552960,
        maxBitrate: 6e6,
        tier: "L",
        level: 90
      }, {
        maxPictureSize: 983040,
        maxBitrate: 1e7,
        tier: "L",
        level: 93
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 12e6,
        tier: "L",
        level: 120
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 3e7,
        tier: "H",
        level: 120
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 2e7,
        tier: "L",
        level: 123
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 5e7,
        tier: "H",
        level: 123
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 25e6,
        tier: "L",
        level: 150
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 1e8,
        tier: "H",
        level: 150
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 4e7,
        tier: "L",
        level: 153
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 16e7,
        tier: "H",
        level: 153
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 6e7,
        tier: "L",
        level: 156
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 24e7,
        tier: "H",
        level: 156
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 6e7,
        tier: "L",
        level: 180
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 24e7,
        tier: "H",
        level: 180
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 12e7,
        tier: "L",
        level: 183
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 48e7,
        tier: "H",
        level: 183
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 24e7,
        tier: "L",
        level: 186
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 8e8,
        tier: "H",
        level: 186
      }],
      ke = [{
        maxPictureSize: 36864,
        maxBitrate: 2e5,
        level: 10
      }, {
        maxPictureSize: 73728,
        maxBitrate: 8e5,
        level: 11
      }, {
        maxPictureSize: 122880,
        maxBitrate: 18e5,
        level: 20
      }, {
        maxPictureSize: 245760,
        maxBitrate: 36e5,
        level: 21
      }, {
        maxPictureSize: 552960,
        maxBitrate: 72e5,
        level: 30
      }, {
        maxPictureSize: 983040,
        maxBitrate: 12e6,
        level: 31
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 18e6,
        level: 40
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 3e7,
        level: 41
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 6e7,
        level: 50
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 12e7,
        level: 51
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 18e7,
        level: 52
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 18e7,
        level: 60
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 24e7,
        level: 61
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 48e7,
        level: 62
      }],
      ie = [{
        maxPictureSize: 147456,
        maxBitrate: 15e5,
        tier: "M",
        level: 0
      }, {
        maxPictureSize: 278784,
        maxBitrate: 3e6,
        tier: "M",
        level: 1
      }, {
        maxPictureSize: 665856,
        maxBitrate: 6e6,
        tier: "M",
        level: 4
      }, {
        maxPictureSize: 1065024,
        maxBitrate: 1e7,
        tier: "M",
        level: 5
      }, {
        maxPictureSize: 2359296,
        maxBitrate: 12e6,
        tier: "M",
        level: 8
      }, {
        maxPictureSize: 2359296,
        maxBitrate: 3e7,
        tier: "H",
        level: 8
      }, {
        maxPictureSize: 2359296,
        maxBitrate: 2e7,
        tier: "M",
        level: 9
      }, {
        maxPictureSize: 2359296,
        maxBitrate: 5e7,
        tier: "H",
        level: 9
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 3e7,
        tier: "M",
        level: 12
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 1e8,
        tier: "H",
        level: 12
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 4e7,
        tier: "M",
        level: 13
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 16e7,
        tier: "H",
        level: 13
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 6e7,
        tier: "M",
        level: 14
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 24e7,
        tier: "H",
        level: 14
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 6e7,
        tier: "M",
        level: 15
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 24e7,
        tier: "H",
        level: 15
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 6e7,
        tier: "M",
        level: 16
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 24e7,
        tier: "H",
        level: 16
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 1e8,
        tier: "M",
        level: 17
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 48e7,
        tier: "H",
        level: 17
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 16e7,
        tier: "M",
        level: 18
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 8e8,
        tier: "H",
        level: 18
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 16e7,
        tier: "M",
        level: 19
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 8e8,
        tier: "H",
        level: 19
      }],
      de = ".01.01.01.01.00",
      me = ".0.110.01.01.01.0",
      Oe = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      Re = ["dtsc", "dtsh", "dtsl", "dtse"],
      ue = [{
        fourCc: "apco",
        bitrate: 45e6,
        alpha: !1
      }, {
        fourCc: "apcs",
        bitrate: 102e6,
        alpha: !1
      }, {
        fourCc: "apcn",
        bitrate: 147e6,
        alpha: !1
      }, {
        fourCc: "apch",
        bitrate: 22e7,
        alpha: !1
      }, {
        fourCc: "ap4h",
        bitrate: 33e7,
        alpha: !0
      }, {
        fourCc: "ap4x",
        bitrate: 5e8,
        alpha: !0
      }],
      Ze = (ee, Me, Pe, Be, Ee) => {
        if ("avc" === ee) {
          const ee = 100,
            Ee = Math.ceil(Me / 16) * Math.ceil(Pe / 16),
            Ne = Ue.find((ee => Ee <= ee.maxMacroblocks && Be <= ee.maxBitrate)) ?? (0, fe.mc)(Ue),
            Qe = Ne ? Ne.level : 0;
          return `avc1.${ee.toString(16).padStart(2,"0")}${"00"}${Qe.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === ee) {
          const ee = "",
            Ee = 1,
            Ne = "6",
            Qe = Me * Pe,
            Fe = Ke.find((ee => Qe <= ee.maxPictureSize && Be <= ee.maxBitrate)) ?? (0, fe.mc)(Ke),
            ge = "B0";
          return `hev1.${ee}${Ee}.${Ne}.${Fe.tier}${Fe.level}.${ge}`
        }
        if ("vp8" === ee) return "vp8";
        if ("vp9" === ee) {
          const ee = Me * Pe,
            Ee = "08";
          return `vp09.${"00"}.${(ke.find((Me=>ee<=Me.maxPictureSize&&Be<=Me.maxBitrate))??(0,fe.mc)(ke)).level.toString().padStart(2,"0")}.${Ee}`
        }
        if ("av1" === ee) {
          const ee = 0,
            Ee = Me * Pe,
            Ne = ie.find((ee => Ee <= ee.maxPictureSize && Be <= ee.maxBitrate)) ?? (0, fe.mc)(ie),
            Qe = "08";
          return `av01.${ee}.${Ne.level.toString().padStart(2,"0")}${Ne.tier}.${Qe}`
        }
        if ("prores" === ee) {
          const ee = 2073600,
            fe = Math.pow(Me * Pe / ee, .95),
            Ne = ue.filter((ee => ee.alpha === Ee));
          let Qe = Ne[0].fourCc,
            Fe = 1 / 0;
          for (const {
              fourCc: Me,
              bitrate: Pe
            }
            of Ne) {
            const ee = Math.abs(Pe * fe - Be);
            ee < Fe && (Fe = ee, Qe = Me)
          }
          return Qe
        }
        throw (0, fe.J)(ee), new TypeError(`Unhandled codec '${String(ee)}'.`)
      },
      Se = ee => {
        const Me = ee.split(".");
        return [1, 1, Number(Me[1]), 2, 1, Number(Me[2]), 3, 1, Number(Me[3]), 4, 1, Me[4] ? Number(Me[4]) : 1]
      },
      re = ee => {
        const Me = ee.split("."),
          Pe = Number(Me[1]),
          Be = Me[2],
          fe = (Pe << 5) + Number(Be.slice(0, -1)),
          Ee = "H" === Be.slice(-1) ? 1 : 0,
          Ne = Number(Me[3]);
        return [129, fe, (Ee << 7) + ((8 === Ne ? 0 : 1) << 6) + ((12 === Ne ? 1 : 0) << 5) + ((Me[4] ? Number(Me[4]) : 0) << 4) + ((Me[5] ? Number(Me[5][0]) : 1) << 3) + ((Me[5] ? Number(Me[5][1]) : 1) << 2) + (Me[5] ? Number(Me[5][2]) : 0), 0]
      },
      Ie = ee => {
        const {
          codec: Me,
          codecDescription: Pe,
          colorSpace: Ee,
          avcCodecInfo: Ne,
          hevcCodecInfo: Qe,
          vp9CodecInfo: Fe,
          av1CodecInfo: ge,
          proresFormat: Ue
        } = ee;
        if ("avc" === Me) {
          if ((0, fe.N)(null !== ee.avcType), Ne) {
            const Me = new Uint8Array([Ne.avcProfileIndication, Ne.profileCompatibility, Ne.avcLevelIndication]);
            return `avc${ee.avcType}.${(0,fe.T)(Me)}`
          }
          if (!Pe || Pe.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${ee.avcType}.${(0,fe.T)(Pe.subarray(1,4))}`
        }
        if ("hevc" === Me) {
          let ee, Me, Be, Ee, Ne, Fe;
          if (Qe) ee = Qe.generalProfileSpace, Me = Qe.generalProfileIdc, Be = (0, fe.Sc)(Qe.generalProfileCompatibilityFlags), Ee = Qe.generalTierFlag, Ne = Qe.generalLevelIdc, Fe = [...Qe.generalConstraintIndicatorFlags];
          else {
            if (!Pe || Pe.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const Qe = (0, fe.ud)(Pe),
              ge = Qe.getUint8(1);
            ee = ge >> 6 & 3, Me = 31 & ge, Be = (0, fe.Sc)(Qe.getUint32(2)), Ee = ge >> 5 & 1, Ne = Qe.getUint8(12), Fe = [];
            for (let ee = 0; ee < 6; ee++) Fe.push(Qe.getUint8(6 + ee))
          }
          let ge = "hev1.";
          for (ge += ["", "A", "B", "C"][ee] + Me, ge += ".", ge += Be.toString(16).toUpperCase(), ge += ".", ge += 0 === Ee ? "L" : "H", ge += Ne; Fe.length > 0 && 0 === Fe[Fe.length - 1];) Fe.pop();
          return Fe.length > 0 && (ge += ".", ge += Fe.map((ee => ee.toString(16).toUpperCase())).join(".")), ge
        }
        if ("vp8" === Me) return "vp8";
        if ("vp9" === Me) {
          if (!Fe) {
            const Me = ee.width * ee.height;
            let Pe = (0, fe.mc)(ke).level;
            for (const ee of ke)
              if (Me <= ee.maxPictureSize) {
                Pe = ee.level;
                break
              } return `vp09.00.${Pe.toString().padStart(2,"0")}.08`
          }
          let Me = `vp09.${Fe.profile.toString().padStart(2,"0")}.${Fe.level.toString().padStart(2,"0")}.${Fe.bitDepth.toString().padStart(2,"0")}.${Fe.chromaSubsampling.toString().padStart(2,"0")}`;
          return Me += `.${Fe.colourPrimaries.toString().padStart(2,"0")}.${Fe.transferCharacteristics.toString().padStart(2,"0")}.${Fe.matrixCoefficients.toString().padStart(2,"0")}.${Fe.videoFullRangeFlag.toString().padStart(2,"0")}`, Me.endsWith(de) && (Me = Me.slice(0, -15)), Me
        }
        if ("av1" === Me) {
          if (!ge) {
            const Me = ee.width * ee.height;
            let Pe = (0, fe.mc)(ke).level;
            for (const ee of ke)
              if (Me <= ee.maxPictureSize) {
                Pe = ee.level;
                break
              } return `av01.0.${Pe.toString().padStart(2,"0")}M.08`
          }
          const Me = ge.profile,
            Pe = ge.level.toString().padStart(2, "0"),
            Ne = ge.tier ? "H" : "M",
            Qe = ge.bitDepth.toString().padStart(2, "0"),
            Fe = ge.monochrome ? "1" : "0",
            Ue = 100 * ge.chromaSubsamplingX + 10 * ge.chromaSubsamplingY + 1 * (ge.chromaSubsamplingX && ge.chromaSubsamplingY ? ge.chromaSamplePosition : 0);
          let Ke, ie, de, Oe;
          (0, Be.t)(ge) ? (Ke = ge.colourPrimaries, ie = ge.transferCharacteristics, de = ge.matrixCoefficients, Oe = ge.videoFullRangeFlag) : (Ke = Ee?.primaries ? fe.g[Ee.primaries] : 1, ie = Ee?.transfer ? fe.z[Ee.transfer] : 1, de = Ee?.matrix ? fe.s[Ee.matrix] : 1, Oe = Ee?.fullRange ? 1 : 0);
          let Re = `av01.${Me}.${Pe}${Ne}.${Qe}`;
          return Re += `.${Fe}.${Ue.toString().padStart(3,"0")}`, Re += `.${Ke.toString().padStart(2,"0")}`, Re += `.${ie.toString().padStart(2,"0")}`, Re += `.${de.toString().padStart(2,"0")}`, Re += `.${Oe}`, Re.endsWith(me) && (Re = Re.slice(0, -17)), Re
        }
        if ("prores" === Me) return Ue ?? "apch";
        throw null !== Me && (0, fe.J)(Me), new TypeError(`Unhandled codec '${Me}'.`)
      },
      De = (ee, Me, Pe) => {
        if ("aac" === ee) return Me >= 2 && Pe <= 24e3 ? "mp4a.40.29" : Pe <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === ee) return "mp3";
        if ("opus" === ee) return "opus";
        if ("vorbis" === ee) return "vorbis";
        if ("flac" === ee) return "flac";
        if ("ac3" === ee) return "ac-3";
        if ("eac3" === ee) return "ec-3";
        if ("dts" === ee) return "dtsc";
        if (Ne.includes(ee)) return ee;
        throw new TypeError(`Unhandled codec '${ee}'.`)
      },
      be = 48e3,
      ve = /^pcm-([usf])(\d+)(be)?$/,
      ne = ee => {
        if ((0, fe.N)(Ne.includes(ee)), "ulaw" === ee) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === ee) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const Me = ve.exec(ee);
        let Pe;
        (0, fe.N)(Me), Pe = "u" === Me[1] ? "unsigned" : "s" === Me[1] ? "signed" : "float";
        return {
          dataType: Pe,
          sampleSize: Number(Me[2]) / 8,
          littleEndian: "be" !== Me[3],
          silentValue: "pcm-u8" === ee ? 128 : 0
        }
      },
      Ae = ee => ee.startsWith("avc1") || ee.startsWith("avc3") ? "avc" : ee.startsWith("hev1") || ee.startsWith("hvc1") ? "hevc" : "vp8" === ee ? "vp8" : ee.startsWith("vp09") ? "vp9" : ee.startsWith("av01") ? "av1" : Oe.includes(ee) ? "prores" : "mp3" === ee || "mp4a.69" === ee || "mp4a.6B" === ee || "mp4a.6b" === ee || "mp4a.40.34" === ee ? "mp3" : ee.startsWith("mp4a.40.") || "mp4a.67" === ee ? "aac" : "opus" === ee || "Opus" === ee ? "opus" : "vorbis" === ee ? "vorbis" : "flac" === ee ? "flac" : "ac-3" === ee || "ac3" === ee ? "ac3" : "ec-3" === ee || "eac3" === ee ? "eac3" : Re.includes(ee) ? "dts" : "ulaw" === ee ? "ulaw" : "alaw" === ee ? "alaw" : ve.test(ee) ? ee : "webvtt" === ee ? "webvtt" : null,
      ae = ee => "avc" === ee ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === ee ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      oe = ee => "aac" === ee ? {
        aac: {
          format: "aac"
        }
      } : "opus" === ee ? {
        opus: {
          format: "opus"
        }
      } : {},
      we = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...Oe],
      Je = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      Xe = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      le = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      Ge = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      Ve = (ee, Me) => {
        if (!ee) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof ee) throw new TypeError("Video chunk metadata must be an object.");
        if (!ee.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof ee.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof ee.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!we.some((Me => ee.decoderConfig.codec.startsWith(Me)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(ee.decoderConfig.codedWidth) || ee.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(ee.decoderConfig.codedHeight) || ee.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== ee.decoderConfig.displayAspectWidth && (!Number.isInteger(ee.decoderConfig.displayAspectWidth) || ee.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== ee.decoderConfig.displayAspectHeight && (!Number.isInteger(ee.decoderConfig.displayAspectHeight) || ee.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== ee.decoderConfig.displayAspectWidth !== (void 0 !== ee.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== ee.decoderConfig.description && !(0, fe.Ab)(ee.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== ee.decoderConfig.colorSpace) {
          const {
            colorSpace: Me
          } = ee.decoderConfig;
          if ("object" !== typeof Me) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const Pe = Object.keys(fe.g);
          if (null != Me.primaries && !Pe.includes(Me.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${Pe.join(", ")}.`);
          const Be = Object.keys(fe.z);
          if (null != Me.transfer && !Be.includes(Me.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${Be.join(", ")}.`);
          const Ee = Object.keys(fe.s);
          if (null != Me.matrix && !Ee.includes(Me.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Ee.join(", ")}.`);
          if (null != Me.fullRange && "boolean" !== typeof Me.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (ee.decoderConfig.codec.startsWith("avc1") || ee.decoderConfig.codec.startsWith("avc3")) {
          if (!Je.test(ee.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (ee.decoderConfig.codec.startsWith("hev1") || ee.decoderConfig.codec.startsWith("hvc1")) {
          if (!Xe.test(ee.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (ee.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== ee.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (ee.decoderConfig.codec.startsWith("vp09")) {
          if (!le.test(ee.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (ee.decoderConfig.codec.startsWith("av01")) {
          if (!Ge.test(ee.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (Oe.some((Me => ee.decoderConfig.codec.startsWith(Me))) && !Oe.some((Me => ee.decoderConfig.codec === Me))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Oe.join(", ")}.`);
        if (null !== Me && Ae(ee.decoderConfig.codec) !== Me) throw new TypeError(`Video chunk metadata decoder configuration codec string '${ee.decoderConfig.codec}' does not fit to the track codec '${Me}'.`)
      },
      ye = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      Le = (ee, Me) => {
        if (!ee) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof ee) throw new TypeError("Audio chunk metadata must be an object.");
        if (!ee.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof ee.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof ee.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!ye.some((Me => ee.decoderConfig.codec.startsWith(Me)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(ee.decoderConfig.sampleRate) || ee.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(ee.decoderConfig.numberOfChannels) || ee.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== ee.decoderConfig.description && !(0, fe.Ab)(ee.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (ee.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== ee.decoderConfig.codec && "mp4a.6B" !== ee.decoderConfig.codec && "mp4a.6b" !== ee.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(ee.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (ee.decoderConfig.codec.startsWith("mp3") || ee.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== ee.decoderConfig.codec && "mp4a.69" !== ee.decoderConfig.codec && "mp4a.6B" !== ee.decoderConfig.codec && "mp4a.6b" !== ee.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (ee.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== ee.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (ee.decoderConfig.description && ee.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (ee.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== ee.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!ee.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (ee.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== ee.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const Me = 42;
          if (!ee.decoderConfig.description || ee.decoderConfig.description.byteLength < Me) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (ee.decoderConfig.codec.startsWith("ac-3") || ee.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== ee.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (ee.decoderConfig.codec.startsWith("ec-3") || ee.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== ee.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (ee.decoderConfig.codec.startsWith("dts")) {
          if (!Re.includes(ee.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${Re.join(", ")}.`)
        } else if ((ee.decoderConfig.codec.startsWith("pcm") || ee.decoderConfig.codec.startsWith("ulaw") || ee.decoderConfig.codec.startsWith("alaw")) && !Ne.includes(ee.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${Ne.join(", ")}).`);
        if (null !== Me && Ae(ee.decoderConfig.codec) !== Me) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${ee.decoderConfig.codec}' does not fit to the track codec '${Me}'.`)
      },
      Ce = ee => {
        if (!ee) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof ee) throw new TypeError("Subtitle metadata must be an object.");
        if (!ee.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof ee.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof ee.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  42654: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ke,
      f: () => Ke,
      i: () => Re,
      m: () => Fe,
      q: () => ue,
      r: () => ge,
      u: () => Ne
    });
    var Be = Pe(42597),
      fe = Pe(42571),
      Ee = Pe(42656);
    new Map, new Map;
    const Ne = ee => {
        if (!ee || "object" !== typeof ee) throw new TypeError("Encoding config must be an object.");
        if (!Be.w.includes(ee.codec)) throw new TypeError(`Invalid video codec '${ee.codec}'. Must be one of: ${Be.w.join(", ")}.`);
        const Me = ee.bitrate;
        if (void 0 === ee.quality && void 0 === Me) throw new TypeError("config.quality must be provided.");
        if (void 0 !== ee.quality && void 0 !== Me) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== ee.quality && !(ee.quality instanceof ke)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== Me && !(Me instanceof ke) && (!Number.isInteger(Me) || Me <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== ee.keyFrameInterval && (!Number.isFinite(ee.keyFrameInterval) || ee.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== ee.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(ee.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== ee.transform) {
          if ("object" !== typeof ee.transform || !ee.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== ee.transform.width && (!Number.isInteger(ee.transform.width) || ee.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== ee.transform.height && (!Number.isInteger(ee.transform.height) || ee.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== ee.transform.fit && !["fill", "contain", "cover"].includes(ee.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== ee.transform.width && void 0 !== ee.transform.height && void 0 === ee.transform.fit && !["fill", "contain", "cover"].includes(ee.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== ee.transform.fit && ["fill", "contain", "cover"].includes(ee.sizeChangeBehavior) && ee.transform.fit !== ee.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== ee.transform.rotate && ![0, 90, 180, 270].includes(ee.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== ee.transform.flip && "boolean" !== typeof ee.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== ee.transform.crop && (0, Ee.k)(ee.transform.crop, "config.transform."), void 0 !== ee.transform.process && "function" !== typeof ee.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== ee.transform.frameRate && (!Number.isFinite(ee.transform.frameRate) || ee.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== ee.transform.force && "boolean" !== typeof ee.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== ee.onEncodedPacket && "function" !== typeof ee.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== ee.onEncoderConfig && "function" !== typeof ee.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== ee.onEncodedSample && "function" !== typeof ee.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        Qe(ee.codec, ee)
      },
      Qe = (ee, Me) => {
        if (!Me || "object" !== typeof Me) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== Me.alpha && !["discard", "keep"].includes(Me.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const Pe = Me.bitrateMode;
        if (void 0 !== Pe && !["constant", "variable"].includes(Pe)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== Me.latencyMode && !["quality", "realtime"].includes(Me.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== Me.fullCodecString && "string" !== typeof Me.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== Me.fullCodecString && (0, Be.S)(Me.fullCodecString) !== ee) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ee}).`);
        if (void 0 !== Me.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(Me.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== Me.scalabilityMode && "string" !== typeof Me.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== Me.contentHint && "string" !== typeof Me.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      Fe = ee => {
        const Me = ee.bitrateMode,
          Pe = ee.quality._toVideoRateControl(ee.codec, ee.width, ee.height, Me),
          Ee = (Me, Pe, fe) => ({
            codec: ee.fullCodecString ?? (0, Be.F)(ee.codec, ee.width, ee.height, fe, "keep" === ee.alpha),
            width: ee.width,
            height: ee.height,
            displayWidth: ee.squarePixelWidth,
            displayHeight: ee.squarePixelHeight,
            bitrate: Me,
            bitrateMode: Pe,
            alpha: ee.alpha ?? "discard",
            framerate: ee.framerate,
            latencyMode: ee.latencyMode,
            hardwareAcceleration: ee.hardwareAcceleration,
            scalabilityMode: ee.scalabilityMode,
            contentHint: ee.contentHint,
            ...(0, Be.R)(ee.codec)
          }),
          Ne = [];
        return null !== Pe.quantizer && Ne.push({
          config: Ee(void 0, "quantizer", Pe.bitrate),
          quantizer: Pe.quantizer
        }), "quantizer" !== Pe.bitrateMode && Ne.push({
          config: Ee(Pe.bitrate, Pe.bitrateMode, Pe.bitrate),
          quantizer: null
        }), (0, fe.N)(Ne.length > 0), Ne
      },
      ge = ee => {
        if (!ee || "object" !== typeof ee) throw new TypeError("Encoding config must be an object.");
        if (!Be.e.includes(ee.codec)) throw new TypeError(`Invalid audio codec '${ee.codec}'. Must be one of: ${Be.e.join(", ")}.`);
        const Me = ee.bitrate;
        if (void 0 === ee.quality && void 0 === Me && !Be.p.includes(ee.codec) && "flac" !== ee.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== ee.quality && void 0 !== Me) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== ee.quality && !(ee.quality instanceof ke)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== Me && !(Me instanceof ke) && (!Number.isInteger(Me) || Me <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== ee.transform) {
          if ("object" !== typeof ee.transform || !ee.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== ee.transform.numberOfChannels && (!Number.isInteger(ee.transform.numberOfChannels) || ee.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== ee.transform.sampleRate && (!Number.isInteger(ee.transform.sampleRate) || ee.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== ee.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(ee.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== ee.transform.process && "function" !== typeof ee.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== ee.onEncodedPacket && "function" !== typeof ee.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== ee.onEncoderConfig && "function" !== typeof ee.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== ee.onEncodedSample && "function" !== typeof ee.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        Ue(ee.codec, ee)
      },
      Ue = (ee, Me) => {
        if (!Me || "object" !== typeof Me) throw new TypeError("Encoding options must be an object.");
        const Pe = Me.bitrateMode;
        if (void 0 !== Pe && !["constant", "variable"].includes(Pe)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== Me.fullCodecString && "string" !== typeof Me.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== Me.fullCodecString && (0, Be.S)(Me.fullCodecString) !== ee) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ee}).`)
      },
      Ke = ee => {
        const Me = ee.bitrateMode;
        return {
          codec: ee.fullCodecString ?? (0, Be.B)(ee.codec, ee.numberOfChannels, ee.sampleRate),
          numberOfChannels: ee.numberOfChannels,
          sampleRate: ee.sampleRate,
          bitrate: ee.quality?._toAudioBitrate(ee.codec),
          bitrateMode: ee.quality?._bitrateMode ?? Me,
          ...(0, Be.P)(ee.codec)
        }
      };
    class ke {
      constructor(ee) {
        if ("number" !== typeof ee && "string" !== typeof ee || (ee = {
            quality: ee
          }), !ee || "object" !== typeof ee) throw new TypeError("options must be an object.");
        if (void 0 !== ee.bitrateMode && !["constant", "variable"].includes(ee.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in ee) {
          if ("string" === typeof ee.quality ? !(ee.quality in ie) : "number" !== typeof ee.quality || Number.isNaN(ee.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== ee.preferBitrate && "boolean" !== typeof ee.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in ee || "quantizer" in ee) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof ee.quality ? ie[ee.quality] : ee.quality, this._preferBitrate = ee.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== ee.bitrate && (!Number.isInteger(ee.bitrate) || ee.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== ee.quantizer && (!Number.isInteger(ee.quantizer) || ee.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === ee.bitrate && void 0 === ee.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in ee) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = ee.bitrate, this._quantizer = ee.quantizer
        }
        this._bitrateMode = ee.bitrateMode
      }
      _toVideoRateControl(ee, Me, Pe, Be) {
        const Ee = de[ee];
        let Ne, Qe = null,
          Fe = this._bitrateMode ?? Be ?? "variable";
        if (void 0 !== this._quantizer) {
          if (Ee)
            if (this._quantizer < Ee.min || this._quantizer > Ee.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${ee}'; must be between ${Ee.min} and ${Ee.max}.`)
            } else Qe = this._quantizer, void 0 === this._bitrate && (Fe = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${ee}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && Ee && !this._preferBitrate && ((0, fe.N)(void 0 !== this._quality), Qe = (0, fe.Z)(Math.round((0, fe.qc)(Ee.worst, Ee.best, this._quality)), Ee.min, Ee.max));
        if (void 0 !== this._bitrate) Ne = this._bitrate;
        else {
          let Be = this._quality;
          void 0 === Be && ((0, fe.N)(null !== Qe && Ee), Be = (0, fe.Z)((Qe - Ee.worst) / (Ee.best - Ee.worst), 0, 1)), Ne = Oe(ee, Me, Pe, me(Be))
        }
        return {
          quantizer: Qe,
          bitrate: Ne,
          bitrateMode: Fe
        }
      }
      _toVideoBitrate(ee, Me, Pe) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, fe.N)(void 0 !== this._quality), Oe(ee, Me, Pe, me(this._quality)))
      }
      _toAudioBitrate(ee) {
        if (Be.p.includes(ee) || "flac" === ee) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const Me = me(this._quality),
          Pe = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [ee];
        if (!Pe) throw new Error(`Unhandled codec: ${ee}`);
        let fe = Pe * Me;
        if ("aac" === ee) {
          fe = [96e3, 128e3, 16e4, 192e3].reduce(((ee, Me) => Math.abs(Me - fe) < Math.abs(ee - fe) ? Me : ee))
        } else if ("opus" === ee || "vorbis" === ee) fe = Math.max(6e3, fe);
        else if ("mp3" === ee) {
          fe = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((ee, Me) => Math.abs(Me - fe) < Math.abs(ee - fe) ? Me : ee))
        }
        return 1e3 * Math.round(fe / 1e3)
      }
    }
    const ie = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      de = {
        avc: {
          min: 0,
          max: 51,
          worst: 41,
          best: 16
        },
        hevc: {
          min: 0,
          max: 51,
          worst: 41,
          best: 16
        },
        vp9: {
          min: 0,
          max: 63,
          worst: 52,
          best: 20
        },
        av1: {
          min: 0,
          max: 255,
          worst: 208,
          best: 80
        }
      },
      me = ee => .3 * Math.exp(2.5538 * ee),
      Oe = (ee, Me, Pe, Be) => {
        const fe = Me * Pe,
          Ee = 3e6,
          Ne = Ee * Math.pow(fe / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [ee] * Be;
        return 1e3 * Math.ceil(Ne / 1e3)
      },
      Re = (ee, Me) => "avc" === ee ? {
        avc: {
          quantizer: Me
        }
      } : "hevc" === ee ? {
        hevc: {
          quantizer: Me
        }
      } : "vp9" === ee ? {
        vp9: {
          quantizer: Me
        }
      } : "av1" === ee ? {
        av1: {
          quantizer: Me
        }
      } : void(0, fe.N)(!1),
      ue = (ee, Me) => void 0 !== ee ? ee : void 0 !== Me ? Me instanceof ke ? Me : new ke({
        bitrate: Me
      }) : void 0
  },
  42613: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee
    });
    var Be, fe = Pe(42571);
    ! function(ee) {
      ee[ee.Silent = 0] = "Silent", ee[ee.Errors = 1] = "Errors", ee[ee.Warnings = 2] = "Warnings", ee[ee.Info = 3] = "Info"
    }(Be || (Be = {}));
    class Ee {
      constructor() {}
      static get level() {
        return Ee._level
      }
      static set level(ee) {
        if (ee !== Be.Silent && ee !== Be.Errors && ee !== Be.Warnings && ee !== Be.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        Ee._level = ee
      }
      static get _emitter() {
        return Ee._emitterInstance ??= new fe.m
      }
      static on(ee, Me, Pe) {
        return Ee._emitter.on(ee, Me, Pe)
      }
      static _error() {
        for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
        Ee._emitter._emit("error", Me), Ee._level >= Be.Errors && console.error(...Me)
      }
      static _warn() {
        for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
        Ee._emitter._emit("warn", Me), Ee._level >= Be.Warnings && console.warn(...Me)
      }
      static _info() {
        for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
        Ee._emitter._emit("info", Me), Ee._level >= Be.Info && console.info(...Me)
      }
    }
    Ee._level = Be.Info, Ee._emitterInstance = null
  },
  42658: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ge,
      c: () => Ue,
      f: () => Fe,
      h: () => Ke,
      l: () => Ne
    });
    Pe(42586);
    var Be = Pe(42597);
    Pe(42571), Pe(42620);
    var fe = Pe(42647);
    Pe(42656), Pe(42654);
    Pe(42605), Pe(42613), "function" === typeof SuppressedError && SuppressedError;
    class Ee {
      constructor() {
        this._connectedTrack = null, this._closingPromise = null, this._closed = !1, this._nominalBitrate = null
      }
      _ensureValidAdd() {
        if (!this._connectedTrack) throw new Error("Source is not connected to an output track.");
        if ("canceled" === this._connectedTrack.output.state) throw new Error("Output has been canceled.");
        if ("finalizing" === this._connectedTrack.output.state || "finalized" === this._connectedTrack.output.state) throw new Error("Output has been finalized.");
        if ("pending" === this._connectedTrack.output.state) throw new Error("Output has not started.");
        if (this._closed) throw new Error("Source is closed.")
      }
      async _start() {}
      async _flushAndClose(ee) {}
      close() {
        if (this._closingPromise) return;
        const ee = this._connectedTrack;
        if (!ee) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === ee.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== ee.output.state && "finalized" !== ee.output.state && ee.output._muxer.onTrackClose(ee)
        })()
      }
      async _flushOrWaitForOngoingClose(ee) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(ee), this._closed = !0
        })()
      }
    }
    class Ne extends Ee {
      constructor(ee) {
        if (super(), !Be.w.includes(ee)) throw new TypeError(`Invalid video codec '${ee}'. Must be one of: ${Be.w.join(", ")}.`);
        this._codec = ee
      }
    }
    const Qe = (ee, Me) => {
      if (ee.metadata.hasOnlyKeyPackets && "key" !== Me.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class Fe extends Ne {
      constructor(ee) {
        super(ee)
      }
      add(ee, Me) {
        if (!(ee instanceof fe.b)) throw new TypeError("packet must be an EncodedPacket.");
        if (ee.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== Me && (!Me || "object" !== typeof Me)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), Qe(this._connectedTrack, ee), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, ee, Me)
      }
    }
    class ge extends Ee {
      constructor(ee) {
        if (super(), !Be.e.includes(ee)) throw new TypeError(`Invalid audio codec '${ee}'. Must be one of: ${Be.e.join(", ")}.`);
        this._codec = ee
      }
    }
    class Ue extends ge {
      constructor(ee) {
        super(ee)
      }
      add(ee, Me) {
        if (!(ee instanceof fe.b)) throw new TypeError("packet must be an EncodedPacket.");
        if (ee.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== Me && (!Me || "object" !== typeof Me)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, ee, Me)
      }
    }
    class Ke extends Ee {
      constructor(ee) {
        if (super(), !Be.s.includes(ee)) throw new TypeError(`Invalid subtitle codec '${ee}'. Must be one of: ${Be.s.join(", ")}.`);
        this._codec = ee
      }
    }
  },
  42577: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee,
      f: () => Fe,
      g: () => fe,
      j: () => Qe,
      l: () => Ne,
      p: () => ge
    });
    var Be = Pe(42571);
    class fe {
      constructor(ee, Me) {
        if (this.data = ee, this.mimeType = Me, !(ee instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof Me) throw new TypeError("mimeType must be a string.")
      }
    }
    class Ee {
      constructor(ee, Me, Pe, Be) {
        if (this.data = ee, this.mimeType = Me, this.name = Pe, this.description = Be, !(ee instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== Me && "string" !== typeof Me) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== Pe && "string" !== typeof Pe) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== Be && "string" !== typeof Be) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const Ne = ee => {
        if (!ee || "object" !== typeof ee) throw new TypeError("tags must be an object.");
        if (void 0 !== ee.title && "string" !== typeof ee.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== ee.description && "string" !== typeof ee.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== ee.artist && "string" !== typeof ee.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== ee.album && "string" !== typeof ee.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== ee.albumArtist && "string" !== typeof ee.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== ee.trackNumber && (!Number.isInteger(ee.trackNumber) || ee.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== ee.tracksTotal && (!Number.isInteger(ee.tracksTotal) || ee.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== ee.discNumber && (!Number.isInteger(ee.discNumber) || ee.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== ee.discsTotal && (!Number.isInteger(ee.discsTotal) || ee.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== ee.genre && "string" !== typeof ee.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== ee.date && (!(ee.date instanceof Date) || Number.isNaN(ee.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== ee.beatsPerMinute && (!Number.isInteger(ee.beatsPerMinute) || ee.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== ee.lyrics && "string" !== typeof ee.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== ee.images) {
          if (!Array.isArray(ee.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const Me of ee.images) {
            if (!Me || "object" !== typeof Me) throw new TypeError("Each image in tags.images must be an object.");
            if (!(Me.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof Me.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(Me.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== ee.comment && "string" !== typeof ee.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== ee.raw) {
          if (!ee.raw || "object" !== typeof ee.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const Me of Object.values(ee.raw))
            if (null !== Me && "string" !== typeof Me && (!Array.isArray(Me) || !Me.every((ee => "string" === typeof ee))) && !(Me instanceof Uint8Array) && !(Me instanceof fe) && !(Me instanceof Ee) && !(0, Be.Xb)(Me)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      Qe = ee => void 0 === ee.title && void 0 === ee.description && void 0 === ee.artist && void 0 === ee.album && void 0 === ee.albumArtist && void 0 === ee.trackNumber && void 0 === ee.tracksTotal && void 0 === ee.discNumber && void 0 === ee.discsTotal && void 0 === ee.genre && void 0 === ee.beatsPerMinute && void 0 === ee.date && void 0 === ee.lyrics && (!ee.images || 0 === ee.images.length) && void 0 === ee.comment && (void 0 === ee.raw || 0 === Object.keys(ee.raw).length),
      Fe = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      ge = ee => {
        if (!ee || "object" !== typeof ee) throw new TypeError("disposition must be an object.");
        if (void 0 !== ee.default && "boolean" !== typeof ee.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== ee.primary && "boolean" !== typeof ee.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== ee.forced && "boolean" !== typeof ee.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== ee.original && "boolean" !== typeof ee.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== ee.commentary && "boolean" !== typeof ee.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== ee.hearingImpaired && "boolean" !== typeof ee.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== ee.visuallyImpaired && "boolean" !== typeof ee.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  42571: (ee, Me, Pe) => {
    function Be(ee) {
      if (!ee) throw new Error("Assertion failed.")
    }
    Pe.d(Me, {
      $b: () => Re,
      $c: () => yM,
      Ab: () => le,
      Ac: () => IM,
      B: () => ve,
      Bd: () => CM,
      D: () => je,
      Dc: () => MM,
      E: () => nM,
      Eb: () => kM,
      Fd: () => re,
      H: () => vM,
      Hc: () => Ce,
      Ib: () => dM,
      J: () => Ye,
      Kb: () => UM,
      Lc: () => Ze,
      Mb: () => BM,
      N: () => Be,
      P: () => Le,
      Pb: () => ae,
      Pc: () => Se,
      R: () => SM,
      Rb: () => ue,
      Sc: () => ye,
      T: () => Ve,
      Ub: () => DM,
      Uc: () => Ke,
      Wc: () => he,
      X: () => Fe,
      Xb: () => TM,
      Yc: () => se,
      Z: () => ze,
      Zc: () => ie,
      _b: () => OM,
      ab: () => LM,
      bd: () => He,
      c: () => Ge,
      dc: () => FM,
      dd: () => qe,
      eb: () => RM,
      fb: () => Xe,
      fc: () => bM,
      fd: () => xe,
      g: () => oe,
      hd: () => AM,
      i: () => NM,
      ib: () => me,
      ic: () => uM,
      ld: () => ne,
      m: () => YM,
      mb: () => EM,
      mc: () => Oe,
      nd: () => Ae,
      q: () => Qe,
      qb: () => ge,
      qc: () => pe,
      qd: () => WM,
      rb: () => We,
      s: () => Je,
      sb: () => te,
      sc: () => iM,
      ud: () => De,
      v: () => Ee,
      vb: () => Te,
      vc: () => ce,
      vd: () => Ie,
      wb: () => eM,
      wc: () => de,
      x: () => fM,
      xd: () => rM,
      yb: () => ZM,
      z: () => we,
      zc: () => Ne,
      zd: () => aM
    });
    const fe = Math.PI / 180,
      Ee = 180 / Math.PI,
      Ne = ee => {
        const Me = (ee % 360 + 360) % 360;
        if (0 === Me || 90 === Me || 180 === Me || 270 === Me) return Me;
        throw new Error(`Invalid rotation ${ee}.`)
      },
      Qe = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      Fe = (ee, Me, Pe) => {
        const [Be, fe, , Ee, Ne] = ee, Qe = Math.abs(Be) * Me + Math.abs(Ee) * Pe, Fe = Math.abs(fe) * Me + Math.abs(Ne) * Pe;
        return de(de(ke(-Me / 2, -Pe / 2), ee), ke(Qe / 2, Fe / 2))
      },
      ge = ee => {
        const [Me, Pe] = ee, Be = Math.atan2(Pe, Ue(ee) ? -Me : Me);
        return Ne(se(Be * Ee, 90))
      },
      Ue = ee => {
        const [Me, Pe, , Be, fe] = ee;
        return Me * fe - Pe * Be < 0
      },
      Ke = ee => {
        const Me = ee * fe,
          Pe = Math.round(Math.cos(Me)),
          Be = Math.round(Math.sin(Me));
        return [Pe, Be, 0, -Be, Pe, 0, 0, 0, 1]
      },
      ke = (ee, Me) => [1, 0, 0, 0, 1, 0, ee, Me, 1],
      ie = (ee, Me) => [ee, 0, 0, 0, Me, 0, 0, 0, 1],
      de = (ee, Me) => {
        const Pe = new Array(9);
        for (let Be = 0; Be < 3; Be++)
          for (let fe = 0; fe < 3; fe++) Pe[3 * Be + fe] = ee[3 * Be] * Me[fe] + ee[3 * Be + 1] * Me[3 + fe] + ee[3 * Be + 2] * Me[6 + fe];
        return Pe
      },
      me = (ee, Me, Pe, Be) => ({
        rotation: Ne(ee + (Me ? -Pe : Pe)),
        flip: Me !== Be
      }),
      Oe = ee => ee && ee[ee.length - 1],
      Re = ee => ee >= 0 && ee < 2 ** 32,
      ue = ee => ee >= -(2 ** 31) && ee < 2 ** 31,
      Ze = ee => {
        let Me = 0;
        for (; 0 === ee.readBits(1) && Me < 32;) Me++;
        if (Me >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << Me) - 1 + ee.readBits(Me)
      },
      Se = ee => {
        const Me = Ze(ee);
        return 0 === (1 & Me) ? -(Me >> 1) : Me + 1 >> 1
      },
      re = (ee, Me, Pe, Be) => {
        for (let fe = Me; fe < Pe; fe++) {
          const Me = Math.floor(fe / 8);
          let Ee = ee[Me];
          const Ne = 7 - (7 & fe);
          Ee &= ~(1 << Ne), Ee |= (Be & 1 << Pe - fe - 1) >> Pe - fe - 1 << Ne, ee[Me] = Ee
        }
      },
      Ie = ee => ee.constructor === Uint8Array ? ee : ArrayBuffer.isView(ee) ? new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength) : new Uint8Array(ee),
      De = ee => ee.constructor === DataView ? ee : ArrayBuffer.isView(ee) ? new DataView(ee.buffer, ee.byteOffset, ee.byteLength) : new DataView(ee),
      be = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const Me = new Uint8Array(3 * ee.length);
          let Pe = 0;
          for (let Be = 0; Be < ee.length; Be++) {
            let fe = ee.charCodeAt(Be);
            if (fe < 128) Me[Pe++] = fe;
            else if (fe < 2048) Me[Pe++] = 192 | fe >> 6, Me[Pe++] = 128 | 63 & fe;
            else if (fe < 55296 || fe > 57343) Me[Pe++] = 224 | fe >> 12, Me[Pe++] = 128 | fe >> 6 & 63, Me[Pe++] = 128 | 63 & fe;
            else {
              const Ee = Be + 1 < ee.length ? ee.charCodeAt(Be + 1) : 0;
              fe < 56320 && Ee >= 56320 && Ee <= 57343 ? (fe = 65536 + (fe - 55296 << 10) + (Ee - 56320), Be++, Me[Pe++] = 240 | fe >> 18, Me[Pe++] = 128 | fe >> 12 & 63, Me[Pe++] = 128 | fe >> 6 & 63, Me[Pe++] = 128 | 63 & fe) : (Me[Pe++] = 239, Me[Pe++] = 191, Me[Pe++] = 189)
            }
          }
          return Me.slice(0, Pe)
        }
      },
      ve = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const Me = ee.trim().toLowerCase();
          if ("utf-8" === Me || "utf8" === Me || "unicode-1-1-utf-8" === Me) this.encoding = "utf-8";
          else if ("utf-16le" === Me || "utf-16" === Me) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== Me) throw new RangeError(`The encoding label provided ('${ee}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(ee) {
          const Me = ee ? Ie(ee) : new Uint8Array(0),
            Pe = [];
          if ("utf-8" === this.encoding) {
            let ee = Me.length >= 3 && 239 === Me[0] && 187 === Me[1] && 191 === Me[2] ? 3 : 0;
            for (; ee < Me.length;) {
              const Be = Me[ee];
              if (Be < 128) {
                Pe.push(Be), ee++;
                continue
              }
              let fe, Ee;
              if (Be >= 194 && Be < 224) fe = 1, Ee = 31 & Be;
              else if (Be >= 224 && Be < 240) fe = 2, Ee = 15 & Be;
              else {
                if (!(Be >= 240 && Be < 245)) {
                  Pe.push(65533), ee++;
                  continue
                }
                fe = 3, Ee = 7 & Be
              }
              let Ne = 224 === Be ? 160 : 240 === Be ? 144 : 128,
                Qe = 237 === Be ? 159 : 244 === Be ? 143 : 191,
                Fe = 1;
              for (; Fe <= fe; Fe++) {
                const Pe = ee + Fe < Me.length ? Me[ee + Fe] : 0;
                if (Pe < Ne || Pe > Qe) break;
                Ee = Ee << 6 | 63 & Pe, Ne = 128, Qe = 191
              }
              ee += Fe, Fe <= fe ? Pe.push(65533) : Ee >= 65536 ? (Ee -= 65536, Pe.push(55296 | Ee >> 10, 56320 | 1023 & Ee)) : Pe.push(Ee)
            }
          } else {
            const ee = "utf-16le" === this.encoding,
              Be = ee ? 255 : 254,
              fe = ee ? 254 : 255;
            let Ee = Me.length >= 2 && Me[0] === Be && Me[1] === fe ? 2 : 0;
            for (; Ee + 1 < Me.length;) {
              const Be = ee ? Me[Ee] | Me[Ee + 1] << 8 : Me[Ee] << 8 | Me[Ee + 1];
              if (Ee += 2, Be >= 55296 && Be <= 56319) {
                const fe = Ee + 1 < Me.length ? ee ? Me[Ee] | Me[Ee + 1] << 8 : Me[Ee] << 8 | Me[Ee + 1] : -1;
                fe >= 56320 && fe <= 57343 ? (Pe.push(Be, fe), Ee += 2) : Pe.push(65533)
              } else Be >= 56320 && Be <= 57343 ? Pe.push(65533) : Pe.push(Be)
            }
            Ee < Me.length && Pe.push(65533)
          }
          let Be = "";
          for (let fe = 0; fe < Pe.length; fe += 8192) Be += String.fromCharCode(...Pe.slice(fe, fe + 8192));
          return Be
        }
      },
      ne = new ve,
      Ae = new be,
      ae = ee => {
        for (let Me = 0; Me < ee.length; Me++) {
          if (ee.charCodeAt(Me) > 255) return !1
        }
        return !0
      },
      oe = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      we = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      Je = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      Xe = ee => !ee || null == ee.primaries && null == ee.transfer && null == ee.matrix && null == ee.fullRange,
      le = ee => ee instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && ee instanceof SharedArrayBuffer || ArrayBuffer.isView(ee);
    class Ge {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let ee;
        const Me = new Promise((Me => {
            let Pe = !1;
            ee = () => {
              Pe || (Me(), this.pending--, Pe = !0)
            }
          })),
          Pe = this.currentPromise;
        return this.currentPromise = Me, this.pending++, await Pe, ee
      }
    }
    const Ve = ee => [...ee].map((ee => ee.toString(16).padStart(2, "0"))).join(""),
      ye = ee => (ee = (ee = (ee = (ee = (ee = ee >> 1 & 1431655765 | (1431655765 & ee) << 1) >> 2 & 858993459 | (858993459 & ee) << 2) >> 4 & 252645135 | (252645135 & ee) << 4) >> 8 & 16711935 | (16711935 & ee) << 8) >> 16 & 65535 | (65535 & ee) << 16) >>> 0,
      Le = (ee, Me, Pe) => {
        let Be = 0,
          fe = ee.length - 1,
          Ee = -1;
        for (; Be <= fe;) {
          const Ne = Be + (fe - Be + 1) / 2 | 0;
          Pe(ee[Ne]) <= Me ? (Ee = Ne, Be = Ne + 1) : fe = Ne - 1
        }
        return Ee
      },
      Ce = () => {
        let ee, Me;
        return {
          promise: new Promise(((Pe, Be) => {
            ee = Pe, Me = Be
          })),
          resolve: ee,
          reject: Me
        }
      },
      We = (ee, Me) => {
        for (let Pe = ee.length - 1; Pe >= 0; Pe--)
          if (Me(ee[Pe])) return Pe;
        return -1
      },
      Ye = ee => {
        throw new Error(`Unexpected value: ${ee}`)
      },
      Te = (ee, Me, Pe) => {
        const Be = ee.getUint8(Me),
          fe = ee.getUint8(Me + 1),
          Ee = ee.getUint8(Me + 2);
        return Pe ? Be | fe << 8 | Ee << 16 : Be << 16 | fe << 8 | Ee
      },
      xe = (ee, Me, Pe, Be) => {
        Pe >>>= 0, Pe &= 16777215, Be ? (ee.setUint8(Me, 255 & Pe), ee.setUint8(Me + 1, Pe >>> 8 & 255), ee.setUint8(Me + 2, Pe >>> 16 & 255)) : (ee.setUint8(Me, Pe >>> 16 & 255), ee.setUint8(Me + 1, Pe >>> 8 & 255), ee.setUint8(Me + 2, 255 & Pe))
      },
      He = (ee, Me, Pe, Be) => {
        (Pe = ze(Pe, -8388608, 8388607)) < 0 && (Pe = Pe + 16777216 & 16777215), xe(ee, Me, Pe, Be)
      },
      qe = (ee, Me, Pe, Be) => {
        Be ? (ee.setUint32(Me + 0, Pe, !0), ee.setInt32(Me + 4, Math.floor(Pe / 2 ** 32), !0)) : (ee.setInt32(Me + 0, Math.floor(Pe / 2 ** 32), !0), ee.setUint32(Me + 4, Pe, !0))
      },
      ze = (ee, Me, Pe) => Math.max(Me, Math.min(Pe, ee)),
      pe = (ee, Me, Pe) => ee + (Me - ee) * Pe,
      ce = (ee, Me) => ee - Math.floor(ee / Me) * Me,
      je = "und",
      se = (ee, Me) => Math.round(ee / Me) * Me,
      he = (ee, Me) => Math.round(ee * Me) / Me,
      te = (ee, Me) => Math.floor(ee * Me) / Me,
      eM = ee => {
        let Me = 0;
        for (; ee;) Me++, ee >>= 1;
        return Me
      },
      MM = ee => {
        let Me = 0;
        for (; 0 !== ee;) ee &= ee - 1, Me++;
        return Me
      },
      PM = /^[a-z]{3}$/,
      BM = ee => PM.test(ee),
      fM = 1e6 * (1 + Number.EPSILON),
      EM = (ee, Me) => {
        const Pe = ee < 0 ? -1 : 1;
        let Be = 0,
          fe = 1,
          Ee = 1,
          Ne = 0,
          Qe = ee = Math.abs(ee);
        for (;;) {
          const ee = Math.floor(Qe),
            Fe = ee * Ee + Be,
            ge = ee * Ne + fe;
          if (ge > Me) return {
            num: Pe * Ee,
            den: Ne
          };
          if (Be = Ee, fe = Ne, Ee = Fe, Ne = ge, Qe = 1 / (Qe - ee), !isFinite(Qe)) break
        }
        return {
          num: Pe * Ee,
          den: Ne
        }
      };
    class NM {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(ee) {
        return this.currentPromise = this.currentPromise.then(ee)
      }
    }
    let QM = null;
    const FM = () => null !== QM ? QM : QM = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let gM = null;
    const UM = () => null !== gM ? gM : gM = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let KM = null;
    const kM = () => null !== KM ? KM : KM = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const iM = ee => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${ee} is not available in this environment.` : `${ee} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      dM = ee => ee instanceof DOMException && "QuotaExceededError" === ee.name && /reclaimed/i.test(ee.message),
      mM = (async () => {})().constructor,
      OM = ee => ee instanceof mM || ee instanceof Promise || "function" === typeof ee?.then,
      RM = (ee, Me) => -1 !== ee ? ee : Me,
      uM = function*(ee) {
        for (const Me in ee) {
          const Pe = ee[Me];
          void 0 !== Pe && (yield {
            key: Me,
            value: Pe
          })
        }
      },
      ZM = ee => {
        switch (ee.toLowerCase()) {
          case "image/jpeg":
          case "image/jpg":
            return ".jpg";
          case "image/png":
            return ".png";
          case "image/gif":
            return ".gif";
          case "image/webp":
            return ".webp";
          case "image/bmp":
            return ".bmp";
          case "image/svg+xml":
            return ".svg";
          case "image/tiff":
            return ".tiff";
          case "image/avif":
            return ".avif";
          case "image/x-icon":
          case "image/vnd.microsoft.icon":
            return ".ico";
          default:
            return null
        }
      },
      SM = ee => {
        let Me = "";
        for (let Pe = 0; Pe < ee.length; Pe++) Me += String.fromCharCode(ee[Pe]);
        return btoa(Me)
      },
      rM = (ee, Me) => {
        if (ee.length !== Me.length) return !1;
        for (let Pe = 0; Pe < ee.length; Pe++)
          if (ee[Pe] !== Me[Pe]) return !1;
        return !0
      },
      IM = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      DM = ee => "number" === typeof ee && !Number.isNaN(ee),
      bM = (ee, Me) => {
        if (Me.includes("://")) return Me;
        if (ee.includes("://")) {
          const Me = ee.indexOf("?"); - 1 !== Me && (ee = ee.slice(0, Me))
        }
        let Pe;
        if (Me.startsWith("/")) {
          const Be = ee.indexOf("://");
          if (-1 === Be) Pe = Me;
          else {
            const fe = ee.indexOf("/", Be + 3);
            Pe = -1 === fe ? ee + Me : ee.slice(0, fe) + Me
          }
        } else {
          const Be = ee.lastIndexOf("/");
          Pe = -1 === Be ? Me : ee.slice(0, Be + 1) + Me
        }
        let Be = "";
        const fe = Pe.indexOf("://");
        if (-1 !== fe) {
          const ee = Pe.indexOf("/", fe + 3); - 1 !== ee && (Be = Pe.slice(0, ee), Pe = Pe.slice(ee))
        }
        const Ee = Pe.split("/"),
          Ne = [];
        for (const Qe of Ee) ".." === Qe ? Ne.pop() : "." !== Qe && Ne.push(Qe);
        return Be + Ne.join("/")
      },
      vM = (ee, Me) => {
        let Pe = -1,
          Be = 1 / 0;
        for (let fe = 0; fe < ee.length; fe++) {
          const Ee = Me(ee[fe]);
          Ee < Be && (Be = Ee, Pe = fe)
        }
        return Pe
      },
      nM = (ee, Me) => {
        let Pe = -1,
          Be = -1 / 0;
        for (let fe = 0; fe < ee.length; fe++) {
          const Ee = Me(ee[fe]);
          Ee > Be && (Be = Ee, Pe = fe)
        }
        return Pe
      },
      AM = ee => {
        Be(Number.isInteger(ee.num)), Be(Number.isInteger(ee.den)), Be(0 !== ee.den);
        let Me = Math.abs(ee.num),
          Pe = Math.abs(ee.den);
        for (; 0 !== Pe;) {
          const ee = Me % Pe;
          Me = Pe, Pe = ee
        }
        const fe = Me || 1;
        return {
          num: ee.num / fe,
          den: ee.den / fe
        }
      },
      aM = (ee, Me) => {
        if ("object" !== typeof ee || !ee) throw new TypeError(`${Me} must be an object.`);
        if (!Number.isInteger(ee.left) || ee.left < 0) throw new TypeError(`${Me}.left must be a non-negative integer.`);
        if (!Number.isInteger(ee.top) || ee.top < 0) throw new TypeError(`${Me}.top must be a non-negative integer.`);
        if (!Number.isInteger(ee.width) || ee.width < 0) throw new TypeError(`${Me}.width must be a non-negative integer.`);
        if (!Number.isInteger(ee.height) || ee.height < 0) throw new TypeError(`${Me}.height must be a non-negative integer.`)
      };
    let oM, wM = 1;
    const JM = new Map,
      XM = new Map,
      lM = () => "undefined" === typeof window,
      GM = () => {
        const ee = new Map,
          Me = new Map;
        self.onmessage = Pe => {
          const Be = Pe.data;
          switch (Be.type) {
            case "set-timeout": {
              const Me = setTimeout((() => {
                ee.delete(Be.timerId), self.postMessage({
                  type: "fire",
                  timerId: Be.timerId
                })
              }), Be.delay);
              ee.set(Be.timerId, Me)
            }
            break;
            case "set-interval": {
              const ee = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: Be.timerId
                })
              }), Be.delay);
              Me.set(Be.timerId, ee)
            }
            break;
            case "clear-timeout": {
              const Me = ee.get(Be.timerId);
              void 0 !== Me && (clearTimeout(Me), ee.delete(Be.timerId))
            }
            break;
            case "clear-interval": {
              const ee = Me.get(Be.timerId);
              void 0 !== ee && (clearInterval(ee), Me.delete(Be.timerId))
            }
          }
        }
      },
      VM = () => {
        if (oM) return oM;
        const ee = `(${GM.toString()})();`,
          Me = URL.createObjectURL(new Blob([ee], {
            type: "text/javascript"
          }));
        return oM = new Worker(Me), URL.revokeObjectURL(Me), oM.onmessage = ee => {
          const Me = ee.data,
            Pe = JM.get(Me.timerId);
          if (Pe) return JM.delete(Me.timerId), void Pe();
          const Be = XM.get(Me.timerId);
          Be && Be()
        }, oM
      },
      yM = (ee, Me) => {
        if (lM()) return {
          id: setInterval(ee, Me)
        };
        const Pe = wM++;
        return XM.set(Pe, (() => {
          ee()
        })), VM().postMessage({
          type: "set-interval",
          timerId: Pe,
          delay: Me
        }), {
          id: Pe
        }
      },
      LM = ee => {
        lM() ? clearInterval(ee.id) : (Be("number" === typeof ee.id), XM.delete(ee.id), VM().postMessage({
          type: "clear-interval",
          timerId: ee.id
        }))
      },
      CM = ee => new Promise((Me => setTimeout(Me, ee))),
      WM = ee => Array.isArray(ee) ? ee : [ee];
    class YM {
      constructor() {
        this._listeners = new Map
      }
      on(ee, Me, Pe) {
        this._listeners.has(ee) || this._listeners.set(ee, new Set);
        const Be = {
          PK: Me,
          once: Pe?.once ?? !1
        };
        return this._listeners.get(ee).add(Be), () => {
          this._listeners.get(ee)?.delete(Be)
        }
      }
      _emit() {
        for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
        const [Be, fe] = Me, Ee = this._listeners.get(Be);
        if (Ee)
          for (const Qe of Ee) {
            try {
              Qe.PK(fe)
            } catch (Ne) {
              console.error(Ne)
            }
            Qe.once && Ee.delete(Qe)
          }
      }
    }
    const TM = ee => null !== ee && "object" === typeof ee && Object.getPrototypeOf(ee) === Object.prototype && Object.values(ee).every((ee => "string" === typeof ee))
  },
  42582: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => VP,
      e: () => yP,
      f: () => GP,
      i: () => XP,
      j: () => CP
    });
    var Be = Pe(42586),
      fe = Pe(42597);
    var Ee;
    ! function(ee) {
      ee[ee.FrameCount = 1] = "FrameCount", ee[ee.FileSize = 2] = "FileSize", ee[ee.Toc = 4] = "Toc"
    }(Ee || (Ee = {}));
    var Ne = Pe(42613),
      Qe = Pe(42571);
    class Fe {
      constructor(ee, Me, Pe, Be, fe) {
        this.bytes = ee, this.view = Me, this.offset = Pe, this.start = Be, this.end = fe, this.bufferPos = Be - Pe
      }
      static tempFromBytes(ee) {
        return new Fe(ee, (0, Qe.ud)(ee), 0, 0, ee.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(ee) {
        this.bufferPos = ee - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(ee) {
        this.bufferPos += ee
      }
      slice(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - ee;
        if (ee < this.start || ee + Me > this.end) throw new RangeError("Slicing outside of original slice.");
        return new Fe(this.bytes, this.view, this.offset, ee, ee + Me)
      }
    }
    const ge = (ee, Me) => {
        if (ee.filePos < ee.start || ee.filePos + Me > ee.end) throw new RangeError(`Tried reading [${ee.filePos}, ${ee.filePos+Me}), but slice is [${ee.start}, ${ee.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      Ue = (ee, Me) => {
        ge(ee, Me);
        const Pe = ee.bytes.subarray(ee.bufferPos, ee.bufferPos + Me);
        return ee.bufferPos += Me, Pe
      };
    var Ke, ke;
    ! function(ee) {
      ee[ee.Unsynchronisation = 128] = "Unsynchronisation", ee[ee.ExtendedHeader = 64] = "ExtendedHeader", ee[ee.ExperimentalIndicator = 32] = "ExperimentalIndicator", ee[ee.Footer = 16] = "Footer"
    }(Ke || (Ke = {})),
    function(ee) {
      ee[ee.ISO_8859_1 = 0] = "ISO_8859_1", ee[ee.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", ee[ee.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", ee[ee.UTF_8 = 3] = "UTF_8"
    }(ke || (ke = {}));
    var ie = Pe(42577);
    class de {
      constructor(ee) {
        this.mutex = new Qe.c, this.trackTimestampInfo = new WeakMap, this.output = ee
      }
      onTrackClose(ee) {}
      validateTimestamp(ee, Me, Pe) {
        let Be = this.trackTimestampInfo.get(ee);
        if (Be) {
          if (Pe && (Be.maxTimestampBeforeLastKeyPacket = Be.maxTimestamp), null !== Be.maxTimestampBeforeLastKeyPacket && Me < Be.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${Me}s, but largest timestamp is ${Be.maxTimestampBeforeLastKeyPacket}s.`);
          Be.maxTimestamp = Math.max(Be.maxTimestamp, Me)
        } else {
          if (!Pe) throw new Error("First packet must be a key packet.");
          Be = {
            maxTimestamp: Me,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(ee, Be)
        }
      }
    }
    var me = Pe(42605),
      Oe = Pe(42592);
    var Re = Pe(42620),
      ue = Pe(42618);
    class Ze {
      constructor(ee) {
        this.writer = ee, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(ee) {
        this.helperView.setUint32(0, ee, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(ee) {
        this.helperView.setUint32(0, Math.floor(ee / 2 ** 32), !1), this.helperView.setUint32(4, ee, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(ee) {
        for (let Me = 0; Me < ee.length; Me++) this.helperView.setUint8(Me % 8, ee.charCodeAt(Me)), Me % 8 === 7 && this.writer.write(this.helper);
        ee.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, ee.length % 8))
      }
      writeBox(ee) {
        if (this.offsets.set(ee, this.writer.getPos()), ee.contents && !ee.children) this.writeBoxHeader(ee, ee.size ?? ee.contents.byteLength + 8), this.writer.write(ee.contents);
        else {
          const Me = this.writer.getPos();
          if (this.writeBoxHeader(ee, 0), ee.contents && this.writer.write(ee.contents), ee.children)
            for (const fe of ee.children) fe && this.writeBox(fe);
          const Pe = this.writer.getPos(),
            Be = ee.size ?? Pe - Me;
          this.writer.seek(Me), this.writeBoxHeader(ee, Be), this.writer.seek(Pe)
        }
      }
      writeBoxHeader(ee, Me) {
        this.writeU32(ee.largeSize ? 1 : Me), this.writeAscii(ee.type), ee.largeSize && this.writeU64(Me)
      }
      measureBoxHeader(ee) {
        return 8 + (ee.largeSize ? 8 : 0)
      }
      patchBox(ee) {
        const Me = this.offsets.get(ee);
        (0, Qe.N)(void 0 !== Me);
        const Pe = this.writer.getPos();
        this.writer.seek(Me), this.writeBox(ee), this.writer.seek(Pe)
      }
      measureBox(ee) {
        if (ee.contents && !ee.children) {
          return this.measureBoxHeader(ee) + ee.contents.byteLength
        } {
          let Me = this.measureBoxHeader(ee);
          if (ee.contents && (Me += ee.contents.byteLength), ee.children)
            for (const Pe of ee.children) Pe && (Me += this.measureBox(Pe));
          return Me
        }
      }
    }
    const Se = new Uint8Array(8),
      re = new DataView(Se.buffer),
      Ie = ee => [(ee % 256 + 256) % 256],
      De = ee => (re.setUint16(0, ee, !1), [Se[0], Se[1]]),
      be = ee => (re.setInt16(0, ee, !1), [Se[0], Se[1]]),
      ve = ee => (re.setUint32(0, ee, !1), [Se[1], Se[2], Se[3]]),
      ne = ee => (re.setUint32(0, ee, !1), [Se[0], Se[1], Se[2], Se[3]]),
      Ae = ee => (re.setInt32(0, ee, !1), [Se[0], Se[1], Se[2], Se[3]]),
      ae = ee => (re.setUint32(0, Math.floor(ee / 2 ** 32), !1), re.setUint32(4, ee, !1), [Se[0], Se[1], Se[2], Se[3], Se[4], Se[5], Se[6], Se[7]]),
      oe = ee => (re.setInt32(0, Math.floor(ee / 2 ** 32), !1), re.setUint32(4, ee, !1), [Se[0], Se[1], Se[2], Se[3], Se[4], Se[5], Se[6], Se[7]]),
      we = ee => (re.setInt16(0, 256 * ee, !1), [Se[0], Se[1]]),
      Je = ee => (re.setInt32(0, 65536 * ee, !1), [Se[0], Se[1], Se[2], Se[3]]),
      Xe = ee => (re.setInt32(0, 2 ** 30 * ee, !1), [Se[0], Se[1], Se[2], Se[3]]),
      le = (ee, Me) => {
        const Pe = [];
        let Be = ee;
        do {
          let ee = 127 & Be;
          Be >>= 7, Pe.length > 0 && (ee |= 128), Pe.push(ee), void 0 !== Me && Me--
        } while (Be > 0 || Me);
        return Pe.reverse()
      },
      Ge = function(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Pe = Array(ee.length).fill(null).map(((Me, Pe) => ee.charCodeAt(Pe)));
        return Me && Pe.push(0), Pe
      },
      Ve = ee => [Je(ee[0]), Je(ee[1]), Xe(ee[2]), Je(ee[3]), Je(ee[4]), Xe(ee[5]), Je(ee[6]), Je(ee[7]), Xe(ee[8])],
      ye = (ee, Me, Pe) => ({
        type: ee,
        contents: Me && new Uint8Array(Me.flat(10)),
        children: Pe
      }),
      Le = (ee, Me, Pe, Be, fe) => ye(ee, [Ie(Me), ve(Pe), Be ?? []], fe),
      Ce = () => ye("styp", [Ge("iso5"), ne(0), Ge("iso5"), Ge("iso6"), Ge("mp41"), Ge("cmfc"), Ge("dash")]),
      We = (ee, Me) => {
        const Pe = Math.max(0, ee.minWrittenTimestamp);
        let Be = Math.max(0, ee.maxWrittenEndTimestamp - Pe);
        return Number.isFinite(Be) || (Be = 0), Le("sidx", 1, 0, [ne(1), ne(UP), ae(kP(Pe, UP)), ae(0), De(0), De(1), ne(2147483647 & Me), ne(kP(Be, UP)), ne(0)])
      },
      Ye = ee => ({
        type: "mdat",
        largeSize: ee
      }),
      Te = ee => ye("moov", void 0, [xe(ee.creationTime, ee.trackDatas), ...ee.trackDatas.map((Me => He(Me, ee.creationTime))), ee.isFragmented ? wM(ee.trackDatas) : null, qM(ee)]),
      xe = (ee, Me) => {
        const Pe = Math.max(0, ...Me.map((ee => Math.max(0, kP(iP(ee), UP) + kP(ee.startTimestampOffset ?? 0, UP))))),
          Be = Math.max(0, ...Me.map((ee => ee.track.id))) + 1,
          fe = !(0, Qe.$b)(ee) || !(0, Qe.$b)(Pe),
          Ee = fe ? ae : ne;
        return Le("mvhd", +fe, 0, [Ee(ee), Ee(ee), ne(UP), Ee(Pe), Je(1), we(1), Array(10).fill(0), Ve(Qe.q), Array(24).fill(0), ne(Be)])
      },
      He = (ee, Me) => {
        const Pe = KP(ee),
          Be = null !== ee.startTimestampOffset && 0 !== ee.startTimestampOffset;
        return ye("trak", void 0, [qe(ee, Me), Be ? ze(ee) : null, pe(ee, Me), void 0 !== Pe.name ? ye("udta", void 0, [ye("name", [...Qe.nd.encode(Pe.name)])]) : null])
      },
      qe = (ee, Me) => {
        const Pe = Math.max(0, kP(iP(ee), UP) + kP(ee.startTimestampOffset ?? 0, UP)),
          Be = !(0, Qe.$b)(Me) || !(0, Qe.$b)(Pe),
          fe = Be ? ae : ne;
        let Ee;
        if ("video" === ee.type && ee.track.metadata.transformationMatrix) Ee = ee.track.metadata.transformationMatrix;
        else if ("video" === ee.type) {
          const {
            rotation: Me,
            flip: Pe
          } = ee.track.metadata, Be = (0, Qe.wc)((0, Qe.Uc)(Me ?? 0), (0, Qe.Zc)(Pe ? -1 : 1, 1));
          Ee = (0, Qe.X)(Be, ee.info.width, ee.info.height)
        } else Ee = Qe.q;
        let Ne = 2;
        !1 !== ee.track.metadata.disposition?.default && (Ne |= 1);
        const Fe = "video" === ee.type ? 0 : "audio" === ee.type ? 1 : "subtitle" === ee.type ? 2 : (0, Qe.J)(ee);
        return Le("tkhd", +Be, Ne, [fe(Me), fe(Me), ne(ee.track.id), ne(0), fe(Pe), Array(8).fill(0), De(0), De(Fe), we("audio" === ee.type ? 1 : 0), De(0), Ve(Ee), Je("video" === ee.type ? ee.info.width : 0), Je("video" === ee.type ? ee.info.height : 0)])
      },
      ze = ee => {
        const Me = ee.startTimestampOffset;
        if ((0, Qe.N)(null !== Me), Me > 0) {
          const Pe = kP(Me, UP),
            Be = kP(iP(ee), UP),
            fe = !(0, Qe.$b)(Pe) || !(0, Qe.$b)(Be),
            Ee = fe ? ae : ne,
            Ne = fe ? oe : Ae;
          return ye("edts", void 0, [Le("elst", fe ? 1 : 0, 0, [ne(2), Ee(Pe), Ne(-1), Je(1), Ee(Be), Ne(0), Je(1)])])
        } {
          const Pe = kP(-Me, ee.timescale),
            Be = Math.max(0, kP(iP(ee), UP) + kP(Me, UP)),
            fe = !(0, Qe.Rb)(Pe) || !(0, Qe.$b)(Be),
            Ee = fe ? ae : ne,
            Ne = fe ? oe : Ae;
          return ye("edts", void 0, [Le("elst", fe ? 1 : 0, 0, [ne(1), Ee(Be), Ne(Pe), Je(1)])])
        }
      },
      pe = (ee, Me) => ye("mdia", void 0, [ce(ee, Me), he(!0, je[ee.type], se[ee.type]), te(ee)]),
      ce = (ee, Me) => {
        const Pe = kP(iP(ee), ee.timescale),
          Be = !(0, Qe.$b)(Me) || !(0, Qe.$b)(Pe),
          fe = Be ? ae : ne;
        return Le("mdhd", +Be, 0, [fe(Me), fe(Me), ne(ee.timescale), fe(Pe), De(NP(ee.track.metadata.languageCode ?? Qe.D)), De(0)])
      },
      je = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      se = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      he = function(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return Le("hdlr", 0, 0, [ee ? Ge("mhlr") : ne(0), Ge(Me), Ge(Be), ne(0), ne(0), Ge(Pe, !0)])
      },
      te = ee => ye("minf", void 0, [eM[ee.type](), MM(), fM(ee)]),
      eM = {
        video: () => Le("vmhd", 0, 1, [De(0), De(0), De(0), De(0)]),
        audio: () => Le("smhd", 0, 0, [De(0), De(0)]),
        subtitle: () => Le("nmhd", 0, 0)
      },
      MM = () => ye("dinf", void 0, [PM()]),
      PM = () => Le("dref", 0, 0, [ne(1)], [BM()]),
      BM = () => Le("url ", 0, 1),
      fM = ee => {
        const Me = ee.compositionTimeOffsetTable.length > 1 || ee.compositionTimeOffsetTable.some((ee => 0 !== ee.sampleCompositionTimeOffset));
        return ye("stbl", void 0, [EM(ee), DM(ee), Me ? aM(ee) : null, Me ? oM(ee) : null, vM(ee), nM(ee), AM(ee), bM(ee)])
      },
      EM = ee => {
        let Me;
        if ("video" === ee.type) Me = NM(eP(ee.track.source._codec, ee.info.decoderConfig.codec), ee);
        else if ("audio" === ee.type) {
          const Pe = PP(ee.track.source._codec, ee.info.decoderConfig.codec, ee.muxer.isQuickTime);
          (0, Qe.N)(Pe), Me = KM(Pe, ee)
        } else "subtitle" === ee.type && (Me = IM(fP[ee.track.source._codec], ee));
        return (0, Qe.N)(Me), Le("stsd", 0, 0, [ne(1)], [Me])
      },
      NM = (ee, Me) => ye(ee, [Array(6).fill(0), De(1), De(0), De(0), Array(12).fill(0), De(Me.info.width), De(Me.info.height), ne(4718592), ne(4718592), ne(0), De(1), Ie(ue.c.length), Ge(ue.c), Array(31 - ue.c.length).fill(0), De(Me.info.hasAlphaChannel ? 32 : 24), be(65535)], [MP[Me.track.source._codec]?.(Me) ?? null, FM(Me), (0, Qe.fb)(Me.info.decoderConfig.colorSpace) ? null : gM(Me), QM(Me)]),
      QM = ee => 0 === ee.avgBitrate && 0 === ee.maxBitrate ? null : ye("btrt", [ne(0), ne(ee.maxBitrate), ne(ee.avgBitrate)]),
      FM = ee => ee.info.pixelAspectRatio.num === ee.info.pixelAspectRatio.den ? null : ye("pasp", [ne(ee.info.pixelAspectRatio.num), ne(ee.info.pixelAspectRatio.den)]),
      gM = ee => {
        const Me = ee.info.decoderConfig.colorSpace;
        return ye("colr", [Ge(ee.muxer.isQuickTime ? "nclc" : "nclx"), De(null != Me?.primaries ? Qe.g[Me.primaries] : 2), De(null != Me?.transfer ? Qe.z[Me.transfer] : 2), De(null != Me?.matrix ? Qe.s[Me.matrix] : 2), ee.muxer.isQuickTime ? [] : Ie((Me?.fullRange ? 1 : 0) << 7)])
      },
      UM = ee => {
        if (!ee.info.decoderConfig) return null;
        const Me = ee.info.decoderConfig,
          Pe = Me.codec.split("."),
          Be = Number(Pe[1]),
          fe = Number(Pe[2]),
          Ee = (Number(Pe[3]) << 4) + ((Pe[4] ? Number(Pe[4]) : 1) << 1) + (Pe[8] ? Number(Pe[8]) : Number(Me.colorSpace?.fullRange ?? 0)),
          Ne = Pe[5] ? Number(Pe[5]) : Me.colorSpace?.primaries ? Qe.g[Me.colorSpace.primaries] : 1,
          Fe = Pe[6] ? Number(Pe[6]) : Me.colorSpace?.transfer ? Qe.z[Me.colorSpace.transfer] : 1,
          ge = Pe[7] ? Number(Pe[7]) : Me.colorSpace?.matrix ? Qe.s[Me.colorSpace.matrix] : 1;
        return Le("vpcC", 1, 0, [Ie(Be), Ie(fe), Ie(Ee), Ie(Ne), Ie(Fe), Ie(ge), De(0)])
      },
      KM = (ee, Me) => {
        let Pe, Be = 0,
          Ee = 16;
        const Ne = fe.p.includes(Me.track.source._codec);
        if (Ne) {
          const ee = Me.track.source._codec,
            {
              sampleSize: Pe
            } = (0, fe.W)(ee);
          Ee = 8 * Pe, Ee > 16 && (Be = 1)
        }
        if (Me.muxer.isQuickTime && (Be = 1), 0 === Be) Pe = [Array(6).fill(0), De(1), De(Be), De(0), ne(0), De(Me.info.numberOfChannels), De(Ee), De(0), De(0), De(Me.info.sampleRate < 65536 ? Me.info.sampleRate : 0), De(0)];
        else {
          const ee = Ne ? 0 : -2;
          Pe = [Array(6).fill(0), De(1), De(Be), De(0), ne(0), De(Me.info.numberOfChannels), De(Math.min(Ee, 16)), be(ee), De(0), De(Me.info.sampleRate < 65536 ? Me.info.sampleRate : 0), De(0), Ne ? [ne(1), ne(Ee / 8), ne(Me.info.numberOfChannels * Ee / 8)] : [ne(0), ne(0), ne(0)], ne(2)]
        }
        return ye(ee, Pe, [BP(Me.track.source._codec, Me.muxer.isQuickTime)?.(Me) ?? null, QM(Me)])
      },
      kM = ee => {
        let Me;
        switch (ee.track.source._codec) {
          case "aac":
            Me = 64;
            break;
          case "mp3":
            Me = 107;
            break;
          case "vorbis":
            Me = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${ee.track.source._codec}`)
        }
        let Pe = [...Ie(Me), ...Ie(21), ...ve(0), ...ne(ee.maxBitrate), ...ne(ee.avgBitrate)];
        if (ee.info.decoderConfig.description) {
          const Me = (0, Qe.vd)(ee.info.decoderConfig.description);
          Pe = [...Pe, ...Ie(5), ...le(Me.byteLength), ...Me]
        }
        return Pe = [...De(1), ...Ie(0), ...Ie(4), ...le(Pe.length), ...Pe, ...Ie(6), ...Ie(1), ...Ie(2)], Pe = [...Ie(3), ...le(Pe.length), ...Pe], Le("esds", 0, 0, Pe)
      },
      iM = ee => ye("wave", void 0, [dM(ee), mM(ee), ye("\0\0\0\0")]),
      dM = ee => ye("frma", [Ge(PP(ee.track.source._codec, ee.info.decoderConfig.codec, ee.muxer.isQuickTime))]),
      mM = ee => {
        const {
          littleEndian: Me
        } = (0, fe.W)(ee.track.source._codec);
        return ye("enda", [De(+Me)])
      },
      OM = ee => {
        let Me = ee.info.numberOfChannels,
          Pe = 3840,
          Be = ee.info.sampleRate,
          fe = 0,
          Ee = 0,
          Ne = new Uint8Array(0);
        const Fe = ee.info.decoderConfig?.description;
        if (Fe) {
          (0, Qe.N)(Fe.byteLength >= 18);
          const ee = (0, Qe.vd)(Fe),
            ge = (0, me.qb)(ee);
          Me = ge.outputChannelCount, Pe = ge.preSkip, Be = ge.inputSampleRate, fe = ge.outputGain, Ee = ge.channelMappingFamily, ge.channelMappingTable && (Ne = ge.channelMappingTable)
        }
        return ye("dOps", [Ie(0), Ie(Me), De(Pe), ne(Be), be(fe), Ie(Ee), ...Ne])
      },
      RM = ee => {
        const Me = ee.info.decoderConfig?.description;
        (0, Qe.N)(Me);
        const Pe = (0, Qe.vd)(Me);
        return Le("dfLa", 0, 0, [...Pe.subarray(4)])
      },
      uM = ee => {
        const {
          littleEndian: Me,
          sampleSize: Pe
        } = (0, fe.W)(ee.track.source._codec);
        return Le("pcmC", 0, 0, [Ie(+Me), Ie(8 * Pe)])
      },
      ZM = ee => {
        (0, Qe.N)(ee.info.primingPacket);
        const Me = (0, me.db)(ee.info.primingPacket.data);
        if (!Me) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const Pe = new Uint8Array(3),
          Be = new Oe.b(Pe);
        return Be.writeBits(2, Me.fscod), Be.writeBits(5, Me.bsid), Be.writeBits(3, Me.bsmod), Be.writeBits(3, Me.acmod), Be.writeBits(1, Me.lfeon), Be.writeBits(5, Me.bitRateCode), Be.writeBits(5, 0), ye("dac3", [...Pe])
      },
      SM = ee => {
        (0, Qe.N)(ee.info.primingPacket);
        const Me = (0, me.kb)(ee.info.primingPacket.data);
        if (!Me) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let Pe = 16;
        for (const Ne of Me.substreams) Pe += 23, Ne.numDepSub > 0 ? Pe += 9 : Pe += 1;
        const Be = Math.ceil(Pe / 8),
          fe = new Uint8Array(Be),
          Ee = new Oe.b(fe);
        Ee.writeBits(13, Me.dataRate), Ee.writeBits(3, Me.substreams.length - 1);
        for (const Ne of Me.substreams) Ee.writeBits(2, Ne.fscod), Ee.writeBits(5, Ne.bsid), Ee.writeBits(1, 0), Ee.writeBits(1, 0), Ee.writeBits(3, Ne.bsmod), Ee.writeBits(3, Ne.acmod), Ee.writeBits(1, Ne.lfeon), Ee.writeBits(3, 0), Ee.writeBits(4, Ne.numDepSub), Ne.numDepSub > 0 ? Ee.writeBits(9, Ne.chanLoc) : Ee.writeBits(1, 0);
        return ye("dec3", [...fe])
      },
      rM = ee => {
        (0, Qe.N)(ee.info.primingPacket);
        const Me = (0, me.gb)(ee.info.primingPacket.data);
        if (!Me) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return ye("ddts", [...(0, me.w)(Me)])
      },
      IM = (ee, Me) => ye(ee, [Array(6).fill(0), De(1)], [EP[Me.track.source._codec](Me), QM(Me)]),
      DM = ee => Le("stts", 0, 0, [ne(ee.timeToSampleTable.length), ee.timeToSampleTable.map((ee => [ne(ee.sampleCount), ne(ee.sampleDelta)]))]),
      bM = ee => {
        if (ee.samples.every((ee => "key" === ee.type))) return null;
        const Me = [...ee.samples.entries()].filter((ee => {
          let [, Me] = ee;
          return "key" === Me.type
        }));
        return Le("stss", 0, 0, [ne(Me.length), Me.map((ee => {
          let [Me] = ee;
          return ne(Me + 1)
        }))])
      },
      vM = ee => Le("stsc", 0, 0, [ne(ee.compactlyCodedChunkTable.length), ee.compactlyCodedChunkTable.map((ee => [ne(ee.firstChunk), ne(ee.samplesPerChunk), ne(1)]))]),
      nM = ee => {
        if ("audio" === ee.type && ee.info.requiresPcmTransformation) {
          const {
            sampleSize: Me
          } = (0, fe.W)(ee.track.source._codec);
          return Le("stsz", 0, 0, [ne(Me * ee.info.numberOfChannels), ne(ee.samples.reduce(((Me, Pe) => Me + kP(Pe.duration, ee.timescale)), 0))])
        }
        return Le("stsz", 0, 0, [ne(0), ne(ee.samples.length), ee.samples.map((ee => ne(ee.size)))])
      },
      AM = ee => ee.finalizedChunks.length > 0 && (0, Qe.mc)(ee.finalizedChunks).offset >= 2 ** 32 ? Le("co64", 0, 0, [ne(ee.finalizedChunks.length), ee.finalizedChunks.map((ee => ae(ee.offset)))]) : Le("stco", 0, 0, [ne(ee.finalizedChunks.length), ee.finalizedChunks.map((ee => ne(ee.offset)))]),
      aM = ee => Le("ctts", 1, 0, [ne(ee.compositionTimeOffsetTable.length), ee.compositionTimeOffsetTable.map((ee => [ne(ee.sampleCount), Ae(ee.sampleCompositionTimeOffset)]))]),
      oM = ee => {
        let Me = 1 / 0,
          Pe = -1 / 0,
          Be = 1 / 0,
          fe = -1 / 0;
        (0, Qe.N)(ee.compositionTimeOffsetTable.length > 0), (0, Qe.N)(ee.samples.length > 0);
        for (let Ne = 0; Ne < ee.compositionTimeOffsetTable.length; Ne++) {
          const Be = ee.compositionTimeOffsetTable[Ne];
          Me = Math.min(Me, Be.sampleCompositionTimeOffset), Pe = Math.max(Pe, Be.sampleCompositionTimeOffset)
        }
        for (let Ne = 0; Ne < ee.samples.length; Ne++) {
          const Me = ee.samples[Ne];
          Be = Math.min(Be, kP(Me.timestamp, ee.timescale)), fe = Math.max(fe, kP(Me.timestamp + Me.duration, ee.timescale))
        }
        const Ee = Math.max(-Me, 0);
        return fe >= 2 ** 31 ? null : Le("cslg", 0, 0, [Ae(Ee), Ae(Me), Ae(Pe), Ae(Be), Ae(fe)])
      },
      wM = ee => ye("mvex", void 0, ee.map(JM)),
      JM = ee => Le("trex", 0, 0, [ne(ee.track.id), ne(1), ne(0), ne(0), ne(0)]),
      XM = (ee, Me) => ye("moof", void 0, [lM(ee), ...Me.map(VM)]),
      lM = ee => Le("mfhd", 0, 0, [ne(ee)]),
      GM = ee => {
        let Me = 0,
          Pe = 0;
        const Be = "delta" === ee.type;
        return Pe |= +Be, Me |= Be ? 1 : 2, Me << 24 | Pe << 16
      },
      VM = ee => ye("traf", void 0, [yM(ee), LM(ee), CM(ee)]),
      yM = ee => {
        (0, Qe.N)(ee.currentChunk);
        let Me = 0;
        Me |= 8, Me |= 16, Me |= 32, Me |= 131072;
        const Pe = ee.currentChunk.samples[1] ?? ee.currentChunk.samples[0],
          Be = {
            duration: Pe.timescaleUnitsToNextSample,
            size: Pe.size,
            flags: GM(Pe)
          };
        return Le("tfhd", 0, 131128, [ne(ee.track.id), ne(Be.duration), ne(Be.size), ne(Be.flags)])
      },
      LM = ee => ((0, Qe.N)(ee.currentChunk), Le("tfdt", 1, 0, [ae(kP(ee.currentChunk.startTimestamp, ee.timescale))])),
      CM = ee => {
        (0, Qe.N)(ee.currentChunk);
        const Me = ee.currentChunk.samples.map((ee => ee.timescaleUnitsToNextSample)),
          Pe = ee.currentChunk.samples.map((ee => ee.size)),
          Be = ee.currentChunk.samples.map(GM),
          fe = ee.currentChunk.samples.map((Me => kP(Me.timestamp - Me.decodeTimestamp, ee.timescale))),
          Ee = new Set(Me),
          Ne = new Set(Pe),
          Fe = new Set(Be),
          ge = new Set(fe),
          Ue = 2 === Fe.size && Be[0] !== Be[1],
          Ke = Ee.size > 1,
          ke = Ne.size > 1,
          ie = !Ue && Fe.size > 1,
          de = ge.size > 1 || [...ge].some((ee => 0 !== ee));
        let me = 0;
        return me |= 1, me |= 4 * +Ue, me |= 256 * +Ke, me |= 512 * +ke, me |= 1024 * +ie, me |= 2048 * +de, Le("trun", 1, me, [ne(ee.currentChunk.samples.length), ne(ee.currentChunk.offset - ee.currentChunk.moofOffset || 0), Ue ? ne(Be[0]) : [], ee.currentChunk.samples.map(((ee, Ee) => [Ke ? ne(Me[Ee]) : [], ke ? ne(Pe[Ee]) : [], ie ? ne(Be[Ee]) : [], de ? Ae(fe[Ee]) : []]))])
      },
      WM = ee => Le("tfra", 1, 0, [ne(ee.track.id), ne(63), ne(ee.finalizedChunks.length), ee.finalizedChunks.map((Me => [ae(kP(Me.samples[0].timestamp, ee.timescale)), ae(Me.moofOffset), ne(Me.trafIndex + 1), ne(1), ne(1)]))]),
      YM = () => Le("mfro", 0, 0, [ne(0)]),
      TM = () => ye("vtte"),
      xM = (ee, Me, Pe, Be, fe) => ye("vttc", void 0, [null !== fe ? ye("vsid", [Ae(fe)]) : null, null !== Pe ? ye("iden", [...Qe.nd.encode(Pe)]) : null, null !== Me ? ye("ctim", [...Qe.nd.encode((0, Re.g)(Me))]) : null, null !== Be ? ye("sttg", [...Qe.nd.encode(Be)]) : null, ye("payl", [...Qe.nd.encode(ee)])]),
      HM = ee => ye("vtta", [...Qe.nd.encode(ee)]),
      qM = ee => {
        const Me = [],
          Pe = ee.format._options.metadataFormat ?? "auto",
          Be = ee.output._metadataTags;
        if ("mdir" === Pe || "auto" === Pe && !ee.isQuickTime) {
          const ee = sM(Be);
          ee && Me.push(ee)
        } else if ("mdta" === Pe) {
          const ee = hM(Be);
          ee && Me.push(ee)
        } else("udta" === Pe || "auto" === Pe && ee.isQuickTime) && zM(Me, ee.output._metadataTags);
        return 0 === Me.length ? null : ye("udta", void 0, Me)
      },
      zM = (ee, Me) => {
        for (const {
            key: Pe,
            value: Be
          }
          of(0, Qe.ic)(Me)) switch (Pe) {
          case "title":
            ee.push(pM("\xa9nam", Be));
            break;
          case "description":
            ee.push(pM("\xa9des", Be));
            break;
          case "artist":
            ee.push(pM("\xa9ART", Be));
            break;
          case "album":
            ee.push(pM("\xa9alb", Be));
            break;
          case "albumArtist":
            ee.push(pM("albr", Be));
            break;
          case "genre":
            ee.push(pM("\xa9gen", Be));
            break;
          case "date":
            ee.push(pM("\xa9day", Be.toISOString().slice(0, 10)));
            break;
          case "comment":
            ee.push(pM("\xa9cmt", Be));
            break;
          case "lyrics":
            ee.push(pM("\xa9lyr", Be));
            break;
          case "raw":
          case "discNumber":
          case "discsTotal":
          case "trackNumber":
          case "tracksTotal":
          case "beatsPerMinute":
          case "images":
            break;
          default:
            (0, Qe.J)(Pe)
        }
        if (Me.raw)
          for (const Pe in Me.raw) {
            const Be = Me.raw[Pe];
            null == Be || 4 !== Pe.length || ee.some((ee => ee.type === Pe)) || ("string" === typeof Be ? ee.push(pM(Pe, Be)) : Be instanceof Uint8Array && ee.push(ye(Pe, Array.from(Be))))
          }
      },
      pM = (ee, Me) => {
        const Pe = Qe.nd.encode(Me);
        return ye(ee, [De(Pe.length), De(NP("und")), Array.from(Pe)])
      },
      cM = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      jM = (ee, Me) => {
        const Pe = [];
        for (const {
            key: Be,
            value: fe
          }
          of(0, Qe.ic)(ee)) switch (Be) {
          case "title":
            Pe.push({
              key: Me ? "title" : "\xa9nam",
              value: tM(fe)
            });
            break;
          case "description":
            Pe.push({
              key: Me ? "description" : "\xa9des",
              value: tM(fe)
            });
            break;
          case "artist":
            Pe.push({
              key: Me ? "artist" : "\xa9ART",
              value: tM(fe)
            });
            break;
          case "album":
            Pe.push({
              key: Me ? "album" : "\xa9alb",
              value: tM(fe)
            });
            break;
          case "albumArtist":
            Pe.push({
              key: Me ? "album_artist" : "aART",
              value: tM(fe)
            });
            break;
          case "comment":
            Pe.push({
              key: Me ? "comment" : "\xa9cmt",
              value: tM(fe)
            });
            break;
          case "genre":
            Pe.push({
              key: Me ? "genre" : "\xa9gen",
              value: tM(fe)
            });
            break;
          case "beatsPerMinute":
            Me || Pe.push({
              key: "tmpo",
              value: ye("data", [ne(21), ne(0), De(fe)])
            });
            break;
          case "lyrics":
            Pe.push({
              key: Me ? "lyrics" : "\xa9lyr",
              value: tM(fe)
            });
            break;
          case "date":
            Pe.push({
              key: Me ? "date" : "\xa9day",
              value: tM(fe.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const ee of fe) "coverFront" === ee.kind && Pe.push({
              key: "covr",
              value: ye("data", [ne(cM[ee.mimeType] ?? 0), ne(0), Array.from(ee.data)])
            });
            break;
          case "trackNumber":
            if (Me) {
              const Me = void 0 !== ee.tracksTotal ? `${fe}/${ee.tracksTotal}` : fe.toString();
              Pe.push({
                key: "track",
                value: tM(Me)
              })
            } else Pe.push({
              key: "trkn",
              value: ye("data", [ne(0), ne(0), De(0), De(fe), De(ee.tracksTotal ?? 0), De(0)])
            });
            break;
          case "discNumber":
            Me || Pe.push({
              key: "disc",
              value: ye("data", [ne(0), ne(0), De(0), De(fe), De(ee.discsTotal ?? 0), De(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, Qe.J)(Be)
        }
        if (ee.raw)
          for (const Be in ee.raw) {
            const fe = ee.raw[Be];
            null == fe || !Me && 4 !== Be.length || Pe.some((ee => ee.key === Be)) || ("string" === typeof fe ? Pe.push({
              key: Be,
              value: tM(fe)
            }) : fe instanceof Uint8Array ? Pe.push({
              key: Be,
              value: ye("data", [ne(0), ne(0), Array.from(fe)])
            }) : fe instanceof ie.g && Pe.push({
              key: Be,
              value: ye("data", [ne(cM[fe.mimeType] ?? 0), ne(0), Array.from(fe.data)])
            }))
          }
        return Pe
      },
      sM = ee => {
        const Me = jM(ee, !1);
        return 0 === Me.length ? null : Le("meta", 0, 0, void 0, [he(!1, "mdir", "", "appl"), ye("ilst", void 0, Me.map((ee => ye(ee.key, void 0, [ee.value]))))])
      },
      hM = ee => {
        const Me = jM(ee, !0);
        return 0 === Me.length ? null : ye("meta", void 0, [he(!1, "mdta", ""), Le("keys", 0, 0, [ne(Me.length)], Me.map((ee => ye("mdta", [...Qe.nd.encode(ee.key)])))), ye("ilst", void 0, Me.map(((ee, Me) => {
          const Pe = String.fromCharCode(...ne(Me + 1));
          return ye(Pe, void 0, [ee.value])
        })))])
      },
      tM = ee => ye("data", [ne(1), ne(0), ...Qe.nd.encode(ee)]),
      eP = (ee, Me) => {
        switch (ee) {
          case "avc":
            return Me.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return Me
        }
      },
      MP = {
        avc: ee => ee.info.decoderConfig && ye("avcC", [...(0, Qe.vd)(ee.info.decoderConfig.description)]),
        hevc: ee => ee.info.decoderConfig && ye("hvcC", [...(0, Qe.vd)(ee.info.decoderConfig.description)]),
        vp8: UM,
        vp9: UM,
        av1: ee => ye("av1C", (0, fe.K)(ee.info.decoderConfig.codec)),
        prores: null
      },
      PP = (ee, Me, Pe) => {
        switch (ee) {
          case "aac":
          case "mp3":
          case "vorbis":
            return "mp4a";
          case "opus":
            return "Opus";
          case "flac":
            return "fLaC";
          case "ulaw":
            return "ulaw";
          case "alaw":
            return "alaw";
          case "pcm-u8":
            return "raw ";
          case "pcm-s8":
            return "sowt";
          case "ac3":
            return "ac-3";
          case "eac3":
            return "ec-3";
          case "dts":
            return Me
        }
        if (Pe) switch (ee) {
          case "pcm-s16":
            return "sowt";
          case "pcm-s16be":
            return "twos";
          case "pcm-s24":
          case "pcm-s24be":
            return "in24";
          case "pcm-s32":
          case "pcm-s32be":
            return "in32";
          case "pcm-f32":
          case "pcm-f32be":
            return "fl32";
          case "pcm-f64":
          case "pcm-f64be":
            return "fl64"
        } else switch (ee) {
          case "pcm-s16":
          case "pcm-s16be":
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
            return "ipcm";
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return "fpcm"
        }
      },
      BP = (ee, Me) => {
        switch (ee) {
          case "aac":
          case "mp3":
          case "vorbis":
            return kM;
          case "opus":
            return OM;
          case "flac":
            return RM;
          case "ac3":
            return ZM;
          case "eac3":
            return SM;
          case "dts":
            return rM
        }
        if (Me) switch (ee) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return iM
        } else switch (ee) {
          case "pcm-s16":
          case "pcm-s16be":
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return uM
        }
        return null
      },
      fP = {
        webvtt: "wvtt"
      },
      EP = {
        webvtt: ee => ye("vttC", [...Qe.nd.encode(ee.info.config.description)])
      },
      NP = ee => {
        (0, Qe.N)(3 === ee.length);
        let Me = 0;
        for (let Pe = 0; Pe < 3; Pe++) Me <<= 5, Me += ee.charCodeAt(Pe) - 96;
        return Me
      };
    var QP = Pe(42629),
      FP = Pe(42631);
    const gP = ee => {
        const Me = ee.filePos,
          Pe = Ue(ee, 9),
          Be = new Oe.b(Pe);
        if (4095 !== Be.readBits(12)) return null;
        Be.skipBits(1);
        if (0 !== Be.readBits(2)) return null;
        const fe = Be.readBits(1),
          Ee = Be.readBits(2) + 1,
          Ne = Be.readBits(4);
        if (15 === Ne) return null;
        Be.skipBits(1);
        const Qe = Be.readBits(3);
        if (0 === Qe) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        Be.skipBits(1), Be.skipBits(1), Be.skipBits(1), Be.skipBits(1);
        const Fe = Be.readBits(13);
        Be.skipBits(11);
        const ge = Be.readBits(2) + 1;
        if (1 !== ge) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let Ke = null;
        return 1 === fe ? ee.filePos -= 2 : Ke = Be.readBits(16), {
          objectType: Ee,
          samplingFrequencyIndex: Ne,
          channelConfiguration: Qe,
          frameLength: Fe,
          numberOfAacFrames: ge,
          crcCheck: Ke,
          startPos: Me
        }
      },
      UP = 57600,
      KP = ee => {
        const Me = {},
          Pe = ee.track;
        return void 0 !== Pe.metadata.name && (Me.name = Pe.metadata.name), Me
      },
      kP = function(ee, Me) {
        const Pe = ee * Me;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(Pe) : Pe
      },
      iP = ee => {
        if (0 === ee.samples.length) return 0;
        let Me = 1 / 0,
          Pe = -1 / 0;
        for (let Be = 0; Be < ee.samples.length; Be++) {
          const fe = ee.samples[Be];
          fe.timestamp < Me && (Me = fe.timestamp), fe.timestamp + fe.duration > Pe && (Pe = fe.timestamp + fe.duration)
        }
        return Me === 1 / 0 ? 0 : Pe - Me
      };
    class dP extends de {
      constructor(ee, Me) {
        super(ee), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new FP.d, this.auxWriter = new QP.d(this.auxTarget, !1), this.auxBoxWriter = new Ze(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, Qe.Hc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = Me, this.formatOptions = {
          ...Me._options
        }, this.isQuickTime = Me instanceof yP, this.isCmaf = Me instanceof VP, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (Me instanceof VP ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const ee = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((ee => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : ee instanceof FP.d)), this.boxWriter = new Ze(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof FP.d && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const ee = await this.output._getInitTarget(),
            Me = new QP.d(ee, !0);
          Me.start(), this.initWriter = Me, this.initBoxWriter = new Ze(Me)
        }
        const Me = this.output.tracks.some((ee => ee.isVideoTrack() && "avc" === ee.source._codec));
        {
          const ee = this.initBoxWriter ?? this.boxWriter;
          if ((0, Qe.N)(ee), this.formatOptions.onFtyp && ee.writer.startTrackingWrites(), ee.writeBox((ee => {
              const Me = 512;
              return ee.isQuickTime ? ye("ftyp", [Ge("qt  "), ne(Me), Ge("qt  ")]) : ee.fragmented ? ee.cmaf ? ye("ftyp", [Ge("iso5"), ne(Me), Ge("iso5"), Ge("iso6"), Ge("mp41"), Ge("cmfc"), Ge("dash")]) : ye("ftyp", [Ge("iso5"), ne(Me), Ge("iso5"), Ge("iso6"), Ge("mp41")]) : ye("ftyp", [Ge("isom"), ne(Me), Ge("isom"), ee.holdsAvc ? Ge("avc1") : [], Ge("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: Me,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: Me,
              start: Pe
            } = ee.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(Me, Pe)
          }
          this.ftypSize = ee.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const Pe of this.output.tracks)
            if (void 0 === Pe.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, Qe.N)(this.writer), (0, Qe.N)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = Ye(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const Pe of this.output.tracks) Pe.isVideoTrack() && Pe.metadata.decoderConfig ? this.getVideoTrackData(Pe, Pe.metadata.primingPacket ?? null, {
          decoderConfig: Pe.metadata.decoderConfig
        }) : Pe.isAudioTrack() && Pe.metadata.decoderConfig && this.getAudioTrackData(Pe, Pe.metadata.primingPacket ?? null, {
          decoderConfig: Pe.metadata.decoderConfig
        });
        ee()
      }
      allTracksAreKnown() {
        for (const ee of this.output.tracks)
          if (!ee.source._closed && !this.trackDatas.some((Me => Me.track === ee))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const ee = this.trackDatas.map((ee => {
          if ("video" === ee.type) return ee.info.decoderConfig.codec;
          if ("audio" === ee.type) return ee.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [ee.track.source._codec]
        }));
        return (ee => {
          let Me = (ee.hasVideo ? "video/" : ee.hasAudio ? "audio/" : "application/") + (ee.isQuickTime ? "quicktime" : "mp4");
          ee.codecStrings.length > 0 && (Me += `; codecs="${[...new Set(ee.codecStrings)].join(", ")}"`);
          return Me
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((ee => "video" === ee.type)),
          hasAudio: this.trackDatas.some((ee => "audio" === ee.type)),
          codecStrings: ee
        })
      }
      getVideoTrackData(ee, Me, Pe) {
        const Be = this.trackDatas.find((Me => Me.track === ee));
        if (Be) return Be;
        (0, fe.bb)(Pe, ee.source._codec), (0, Qe.N)(Pe), (0, Qe.N)(Pe.decoderConfig);
        const Ee = {
          ...Pe.decoderConfig
        };
        (0, Qe.N)(void 0 !== Ee.codedWidth), (0, Qe.N)(void 0 !== Ee.codedHeight);
        let Ne = !1;
        if ("avc" !== ee.source._codec || Ee.description) {
          if ("hevc" === ee.source._codec && !Ee.description) {
            if (!Me) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const ee = (0, me.P)(Me.data);
            if (!ee) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            Ee.description = (0, me.zb)(ee), Ne = !0
          }
        } else {
          if (!Me) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const ee = (0, me.K)(Me.data);
          if (!ee) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          Ee.description = (0, me.vb)(ee), Ne = !0
        }
        const Fe = (0, Qe.mb)(1 / (ee.metadata.frameRate ?? UP), 1e6).den,
          ge = Ee.displayAspectWidth,
          Ue = Ee.displayAspectHeight,
          Ke = void 0 === ge || void 0 === Ue ? {
            num: 1,
            den: 1
          } : (0, Qe.hd)({
            num: ge * Ee.codedHeight,
            den: Ue * Ee.codedWidth
          }),
          ke = "ap4h" === Ee.codec || "ap4x" === Ee.codec,
          ie = {
            muxer: this,
            track: ee,
            type: "video",
            info: {
              width: Ee.codedWidth,
              height: Ee.codedHeight,
              pixelAspectRatio: Ke,
              decoderConfig: Ee,
              requiresAnnexBTransformation: Ne,
              hasAlphaChannel: ke
            },
            timescale: Fe,
            samples: [],
            sampleQueue: [],
            timestampProcessingQueue: [],
            timeToSampleTable: [],
            compositionTimeOffsetTable: [],
            lastTimescaleUnits: null,
            lastSample: null,
            startTimestampOffset: null,
            finalizedChunks: [],
            currentChunk: null,
            compactlyCodedChunkTable: [],
            closed: !1,
            avgBitrate: ee.source._nominalBitrate ?? ee.metadata.averageBitrate ?? 0,
            maxBitrate: ee.source._nominalBitrate ?? ee.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(ie), this.trackDatas.sort(((ee, Me) => ee.track.id - Me.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), ie
      }
      getAudioTrackData(ee, Me, Pe) {
        const Ee = this.trackDatas.find((Me => Me.track === ee));
        if (Ee) return Ee;
        (0, fe.X)(Pe, ee.source._codec), (0, Qe.N)(Pe), (0, Qe.N)(Pe.decoderConfig);
        const Ne = {
          ...Pe.decoderConfig
        };
        let ge = !1;
        if ("aac" === ee.source._codec && !Ne.description) {
          if (!Me) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const ee = gP(Fe.tempFromBytes(Me.data));
          if (!ee) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const Pe = Be.f[ee.samplingFrequencyIndex],
            fe = Be.d[ee.channelConfiguration];
          if (void 0 === Pe || void 0 === fe) throw new Error("Invalid ADTS frame header.");
          Ne.description = (0, Be.i)({
            objectType: ee.objectType,
            outputSampleRate: Pe,
            outputNumberOfChannels: fe
          }), ge = !0
        }
        if (!Me) {
          if ("ac3" === ee.source._codec || "eac3" === ee.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === ee.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const Ue = {
          muxer: this,
          track: ee,
          type: "audio",
          info: {
            numberOfChannels: Pe.decoderConfig.numberOfChannels,
            sampleRate: Pe.decoderConfig.sampleRate,
            decoderConfig: Ne,
            requiresPcmTransformation: !this.isFragmented && fe.p.includes(ee.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: ge,
            primingPacket: Me
          },
          timescale: Ne.sampleRate,
          samples: [],
          sampleQueue: [],
          timestampProcessingQueue: [],
          timeToSampleTable: [],
          compositionTimeOffsetTable: [],
          lastTimescaleUnits: null,
          lastSample: null,
          startTimestampOffset: null,
          finalizedChunks: [],
          currentChunk: null,
          compactlyCodedChunkTable: [],
          closed: !1,
          avgBitrate: ee.source._nominalBitrate ?? ee.metadata.averageBitrate ?? 0,
          maxBitrate: ee.source._nominalBitrate ?? ee.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(Ue), this.trackDatas.sort(((ee, Me) => ee.track.id - Me.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Ue
      }
      getSubtitleTrackData(ee, Me) {
        const Pe = this.trackDatas.find((Me => Me.track === ee));
        if (Pe) return Pe;
        (0, fe._)(Me), (0, Qe.N)(Me), (0, Qe.N)(Me.config);
        const Be = {
          muxer: this,
          track: ee,
          type: "subtitle",
          info: {
            config: Me.config
          },
          timescale: 1e3,
          samples: [],
          sampleQueue: [],
          timestampProcessingQueue: [],
          timeToSampleTable: [],
          compositionTimeOffsetTable: [],
          lastTimescaleUnits: null,
          lastSample: null,
          startTimestampOffset: null,
          finalizedChunks: [],
          currentChunk: null,
          compactlyCodedChunkTable: [],
          closed: !1,
          avgBitrate: ee.source._nominalBitrate ?? ee.metadata.averageBitrate ?? 0,
          maxBitrate: ee.source._nominalBitrate ?? ee.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(Be), this.trackDatas.sort(((ee, Me) => ee.track.id - Me.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Be
      }
      async addEncodedVideoPacket(ee, Me, Pe) {
        const Be = await this.mutex.acquire();
        try {
          const Be = this.getVideoTrackData(ee, Me, Pe);
          let fe = Me.data;
          if (Be.info.requiresAnnexBTransformation) {
            const ee = [...(0, me.Z)(fe)].map((ee => fe.subarray(ee.offset, ee.offset + ee.length)));
            if (0 === ee.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            fe = (0, me.B)(ee, 4)
          }
          this.validateTimestamp(Be.track, Me.timestamp, "key" === Me.type);
          const Ee = this.createSampleForTrack(Be, fe, Me.timestamp, Me.duration, Me.type);
          await this.registerSample(Be, Ee)
        } finally {
          Be()
        }
      }
      async addEncodedAudioPacket(ee, Me, Pe) {
        const Be = await this.mutex.acquire();
        try {
          const Be = this.getAudioTrackData(ee, Me, Pe);
          let Ee = Me.data;
          if (Be.info.requiresAdtsStripping) {
            const ee = gP(Fe.tempFromBytes(Ee));
            if (!ee) throw new Error("Expected ADTS frame, didn't get one.");
            const Me = null === ee.crcCheck ? 7 : 9;
            Ee = Ee.subarray(Me)
          }
          this.validateTimestamp(Be.track, Me.timestamp, "key" === Me.type);
          let Ne = Me.timestamp,
            Qe = Me.duration;
          if (Be.info.requiresPcmTransformation) {
            const ee = (0, fe.W)(Be.info.decoderConfig.codec).sampleSize * Be.info.numberOfChannels;
            if (Qe = Ee.byteLength / ee / Be.info.sampleRate, null !== Be.info.expectedNextPcmPacketTimestamp) {
              const ee = Ne - Be.info.expectedNextPcmPacketTimestamp;
              if (ee < .01) Ne = Be.info.expectedNextPcmPacketTimestamp;
              else {
                const Me = await this.padWithSilence(Be, Be.info.expectedNextPcmPacketTimestamp, ee);
                Ne = Be.info.expectedNextPcmPacketTimestamp + Me
              }
            }
            Be.info.expectedNextPcmPacketTimestamp = Ne + Qe
          }
          const ge = this.createSampleForTrack(Be, Ee, Ne, Qe, Me.type);
          await this.registerSample(Be, ge)
        } finally {
          Be()
        }
      }
      async padWithSilence(ee, Me, Pe) {
        const Be = kP(Pe, ee.timescale);
        if (Pe = Be / ee.timescale, Be > 0) {
          const {
            sampleSize: Ee,
            silentValue: Ne
          } = (0, fe.W)(ee.info.decoderConfig.codec), Qe = Be * ee.info.numberOfChannels, Fe = new Uint8Array(Ee * Qe).fill(Ne), ge = this.createSampleForTrack(ee, new Uint8Array(Fe.buffer), Me, Pe, "key");
          await this.registerSample(ee, ge)
        }
        return Pe
      }
      async addSubtitleCue(ee, Me, Pe) {
        const Be = await this.mutex.acquire();
        try {
          const Be = this.getSubtitleTrackData(ee, Pe);
          this.validateTimestamp(Be.track, Me.timestamp, !0), "webvtt" === ee.source._codec && (Be.cueQueue.push(Me), await this.processWebVTTCues(Be, Me.timestamp))
        } finally {
          Be()
        }
      }
      async processWebVTTCues(ee, Me) {
        for (; ee.cueQueue.length > 0;) {
          ee.lastCueEndTimestamp ??= Math.min(0, ee.cueQueue[0].timestamp);
          const Pe = new Set([]);
          for (const ge of ee.cueQueue)(0, Qe.N)(ge.timestamp <= Me), (0, Qe.N)(ee.lastCueEndTimestamp <= ge.timestamp + ge.duration), Pe.add(Math.max(ge.timestamp, ee.lastCueEndTimestamp)), Pe.add(ge.timestamp + ge.duration);
          const Be = [...Pe].sort(((ee, Me) => ee - Me)),
            fe = Be[0],
            Ee = Be[1] ?? fe;
          if (Me < Ee) break;
          if (ee.lastCueEndTimestamp < fe) {
            this.auxWriter.seek(0);
            const Me = TM();
            this.auxBoxWriter.writeBox(Me);
            const Pe = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              Be = this.createSampleForTrack(ee, Pe, ee.lastCueEndTimestamp, fe - ee.lastCueEndTimestamp, "key");
            await this.registerSample(ee, Be), ee.lastCueEndTimestamp = fe
          }
          this.auxWriter.seek(0);
          for (let Me = 0; Me < ee.cueQueue.length; Me++) {
            const Pe = ee.cueQueue[Me];
            if (Pe.timestamp >= Ee) break;
            Re.j.lastIndex = 0;
            const Be = Re.j.test(Pe.text),
              Ne = Pe.timestamp + Pe.duration;
            let Qe = ee.cueToSourceId.get(Pe);
            if (void 0 === Qe && Ee < Ne && (Qe = ee.nextSourceId++, ee.cueToSourceId.set(Pe, Qe)), Pe.notes) {
              const ee = HM(Pe.notes);
              this.auxBoxWriter.writeBox(ee)
            }
            const Fe = xM(Pe.text, Be ? fe : null, Pe.identifier ?? null, Pe.settings ?? null, Qe ?? null);
            this.auxBoxWriter.writeBox(Fe), Ne === Ee && ee.cueQueue.splice(Me--, 1)
          }
          const Ne = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            Fe = this.createSampleForTrack(ee, Ne, fe, Ee - fe, "key");
          await this.registerSample(ee, Fe), ee.lastCueEndTimestamp = Ee
        }
      }
      createSampleForTrack(ee, Me, Pe, Be, fe) {
        return {
          timestamp: Pe,
          decodeTimestamp: Pe,
          duration: Be,
          data: Me,
          size: Me.byteLength,
          type: fe,
          timescaleUnitsToNextSample: kP(Be, ee.timescale)
        }
      }
      processTimestamps(ee, Me) {
        if (0 === ee.timestampProcessingQueue.length) return;
        if ("audio" === ee.type && ee.info.requiresPcmTransformation) {
          (0, Qe.N)(!this.isFragmented), ee.startTimestampOffset ??= ee.timestampProcessingQueue[0].timestamp;
          let Me = 0;
          for (let Pe = 0; Pe < ee.timestampProcessingQueue.length; Pe++) {
            const Be = ee.timestampProcessingQueue[Pe];
            Me += kP(Be.duration, ee.timescale)
          }
          if (0 === ee.timeToSampleTable.length) ee.timeToSampleTable.push({
            sampleCount: Me,
            sampleDelta: 1
          });
          else {
            (0, Qe.mc)(ee.timeToSampleTable).sampleCount += Me
          }
          return void(ee.timestampProcessingQueue.length = 0)
        }
        const Pe = ee.timestampProcessingQueue.map((ee => ee.timestamp)).sort(((ee, Me) => ee - Me));
        this.isFragmented ? ee.startTimestampOffset ??= Math.min(Pe[0], 0) : ee.startTimestampOffset ??= Pe[0];
        for (let Be = 0; Be < ee.timestampProcessingQueue.length; Be++) {
          const Me = ee.timestampProcessingQueue[Be];
          Me.decodeTimestamp = Pe[Be];
          const fe = kP(Me.timestamp - Me.decodeTimestamp, ee.timescale),
            Ee = kP(Me.duration, ee.timescale);
          if (null !== ee.lastTimescaleUnits) {
            (0, Qe.N)(ee.lastSample);
            const Pe = kP(Me.decodeTimestamp, ee.timescale, !1),
              Be = Math.round(Pe - ee.lastTimescaleUnits);
            if ((0, Qe.N)(Be >= 0), ee.lastTimescaleUnits += Be, ee.lastSample.timescaleUnitsToNextSample = Be, !this.isFragmented) {
              let Me = (0, Qe.mc)(ee.timeToSampleTable);
              if ((0, Qe.N)(Me), 1 === Me.sampleCount) {
                Me.sampleDelta = Be;
                const Pe = ee.timeToSampleTable[ee.timeToSampleTable.length - 2];
                Pe && Pe.sampleDelta === Be && (Pe.sampleCount++, ee.timeToSampleTable.pop(), Me = Pe)
              } else Me.sampleDelta !== Be && (Me.sampleCount--, ee.timeToSampleTable.push(Me = {
                sampleCount: 1,
                sampleDelta: Be
              }));
              Me.sampleDelta === Ee ? Me.sampleCount++ : ee.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: Ee
              });
              const Pe = (0, Qe.mc)(ee.compositionTimeOffsetTable);
              (0, Qe.N)(Pe), Pe.sampleCompositionTimeOffset === fe ? Pe.sampleCount++ : ee.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: fe
              })
            }
          } else ee.lastTimescaleUnits = kP(Me.decodeTimestamp, ee.timescale, !1), this.isFragmented || (ee.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: Ee
          }), ee.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: fe
          }));
          ee.lastSample = Me
        }
        if (ee.timestampProcessingQueue.length = 0, (0, Qe.N)(ee.lastSample), (0, Qe.N)(null !== ee.lastTimescaleUnits), void 0 !== Me && 0 === ee.lastSample.timescaleUnitsToNextSample) {
          (0, Qe.N)("key" === Me.type);
          const Pe = kP(Me.timestamp, ee.timescale, !1),
            Be = Math.round(Pe - ee.lastTimescaleUnits);
          ee.lastSample.timescaleUnitsToNextSample = Be
        }
      }
      async registerSample(ee, Me) {
        "key" === Me.type && this.processTimestamps(ee, Me), ee.timestampProcessingQueue.push(Me), this.isFragmented ? (ee.sampleQueue.push(Me), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(ee, Me) : await this.addSampleToTrack(ee, Me)
      }
      async addSampleToTrack(ee, Me) {
        if (!this.isFragmented && (ee.samples.push(Me), "reserve" === this.fastStart)) {
          const Me = ee.track.metadata.maximumPacketCount;
          if ((0, Qe.N)(void 0 !== Me), ee.samples.length > Me) throw new Error(`Track #${ee.track.id} has already reached the maximum packet count (${Me}). Either add less packets or increase the maximum packet count.`)
        }
        let Pe = !1;
        if (ee.currentChunk) {
          ee.currentChunk.startTimestamp = Math.min(ee.currentChunk.startTimestamp, Me.timestamp);
          const Be = Me.timestamp - ee.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const fe = this.trackDatas.every((Pe => {
              if (ee === Pe) return "key" === Me.type;
              const Be = Pe.sampleQueue[0];
              return Be ? "key" === Be.type : Pe.closed
            }));
            Be >= this.minimumFragmentDuration && fe && Me.timestamp > this.maxWrittenTimestamp && (Pe = !0, await this.finalizeFragment())
          } else Pe = Be >= .5
        } else Pe = !0;
        Pe && (ee.currentChunk && await this.finalizeCurrentChunk(ee), ee.currentChunk = {
          startTimestamp: Me.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, Qe.N)(ee.currentChunk), ee.currentChunk.samples.push(Me), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, Me.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, Me.timestamp + Me.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, Me.timestamp))
      }
      async finalizeCurrentChunk(ee) {
        if ((0, Qe.N)(!this.isFragmented), (0, Qe.N)(this.writer), !ee.currentChunk) return;
        ee.finalizedChunks.push(ee.currentChunk), this.finalizedChunks.push(ee.currentChunk);
        let Me = ee.currentChunk.samples.length;
        if ("audio" === ee.type && ee.info.requiresPcmTransformation && (Me = ee.currentChunk.samples.reduce(((Me, Pe) => Me + kP(Pe.duration, ee.timescale)), 0)), 0 !== ee.compactlyCodedChunkTable.length && (0, Qe.mc)(ee.compactlyCodedChunkTable).samplesPerChunk === Me || ee.compactlyCodedChunkTable.push({
            firstChunk: ee.finalizedChunks.length,
            samplesPerChunk: Me
          }), "in-memory" !== this.fastStart) {
          ee.currentChunk.offset = this.writer.getPos();
          for (const Me of ee.currentChunk.samples)(0, Qe.N)(Me.data), this.writer.write(Me.data), Me.data = null;
          await this.writer.flush()
        } else ee.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, Qe.N)(this.isFragmented), ee || this.allTracksAreKnown()) ee: for (;;) {
          let Me = null,
            Pe = 1 / 0;
          for (const fe of this.trackDatas) {
            if (!ee && 0 === fe.sampleQueue.length && !fe.closed) break ee;
            fe.sampleQueue.length > 0 && fe.sampleQueue[0].timestamp < Pe && (Me = fe, Pe = fe.sampleQueue[0].timestamp)
          }
          if (!Me) break;
          const Be = Me.sampleQueue.shift();
          await this.addSampleToTrack(Me, Be)
        }
      }
      async finalizeFragment() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, Qe.N)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const ee = this.initBoxWriter ?? this.boxWriter;
          (0, Qe.N)(ee), this.formatOptions.onMoov && ee.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const Me = Te(this);
          if (ee.writeBox(Me), this.formatOptions.onMoov) {
            const {
              data: Me,
              start: Pe
            } = ee.writer.stopTrackingWrites();
            this.formatOptions.onMoov(Me, Pe)
          }
          if (this.isCmaf) {
            (0, Qe.N)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new Ze(this.writer);
            const ee = this.boxWriter.measureBox(Ce()),
              Me = this.boxWriter.measureBox(We(this, 0));
            this.segmentHeaderSize = ee + Me, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, Qe.N)(this.writer), (0, Qe.N)(this.boxWriter);
        const Me = this.trackDatas.filter((ee => ee.currentChunk));
        if (0 === Me.length) return void(ee && await this.writer.flush());
        const Pe = this.nextFragmentNumber++,
          Be = XM(Pe, Me),
          fe = this.writer.getPos(),
          Ee = fe + this.boxWriter.measureBox(Be);
        let Ne = Ee + 8,
          Fe = 1 / 0;
        for (let ie = 0; ie < Me.length; ie++) {
          const ee = Me[ie];
          (0, Qe.N)(ee.currentChunk), (0, Qe.N)(null !== ee.startTimestampOffset), ee.currentChunk.offset = Ne, ee.currentChunk.moofOffset = fe, ee.currentChunk.trafIndex = ie, ee.currentChunk.startTimestamp -= ee.startTimestampOffset;
          for (const Me of ee.currentChunk.samples) Ne += Me.size, Me.timestamp -= ee.startTimestampOffset, Me.decodeTimestamp -= ee.startTimestampOffset;
          Fe = Math.min(Fe, ee.currentChunk.startTimestamp)
        }
        const ge = Ne - Ee,
          Ue = ge >= 2 ** 32;
        if (Ue)
          for (const Qe of Me) Qe.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const Ke = XM(Pe, Me);
        if (this.boxWriter.writeBox(Ke), this.formatOptions.onMoof) {
          const {
            data: ee,
            start: Me
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(ee, Me, Fe)
        }(0, Qe.N)(this.writer.getPos() === Ee), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const ke = Ye(Ue);
        ke.size = ge, this.boxWriter.writeBox(ke), this.writer.seek(Ee + (Ue ? 16 : 8));
        for (const Qe of Me)
          for (const ee of Qe.currentChunk.samples) this.writer.write(ee.data), ee.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: ee,
            start: Me
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(ee, Me)
        }
        for (const Qe of Me) Qe.finalizedChunks.push(Qe.currentChunk), this.finalizedChunks.push(Qe.currentChunk), Qe.currentChunk = null;
        ee && await this.writer.flush()
      }
      async registerSampleFastStartReserve(ee, Me) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(ee, Me)) : ee.sampleQueue.push(Me)
      }
      async createFastStartReserveMdat() {
        (0, Qe.N)(this.writer), (0, Qe.N)(this.boxWriter), this.ensureOneEnabledTrack();
        const ee = Te(this),
          Me = this.boxWriter.measureBox(ee) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, Qe.N)(null !== this.ftypSize), this.writer.seek(this.ftypSize + Me), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = Ye(!0), this.boxWriter.writeBox(this.mdat);
        for (const Pe of this.trackDatas) {
          for (const ee of Pe.sampleQueue) await this.addSampleToTrack(Pe, ee);
          Pe.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, Qe.N)("reserve" === this.fastStart);
        let ee = 0;
        for (const Me of this.trackDatas) {
          const Pe = Me.track.metadata.maximumPacketCount;
          (0, Qe.N)(void 0 !== Pe), ee += 8 * Math.ceil(2 / 3 * Pe), ee += 4 * Pe, ee += 8 * Math.ceil(2 / 3 * Pe), ee += 12 * Math.ceil(2 / 3 * Pe), ee += 4 * Pe, ee += 8 * Pe
        }
        return ee
      }
      async onTrackClose(ee) {
        const Me = await this.mutex.acquire(),
          Pe = this.trackDatas.find((Me => Me.track === ee));
        Pe && (Pe.closed = !0, "subtitle" === Pe.type && "webvtt" === ee.source._codec && await this.processWebVTTCues(Pe, 1 / 0), this.processTimestamps(Pe)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), Me()
      }
      ensureOneEnabledTrack() {
        for (const ee of ["video", "audio", "subtitle"]) {
          const Me = this.trackDatas.filter((Me => Me.type === ee));
          if (0 === Me.length) continue;
          if (!Me.some((ee => !1 !== ee.track.metadata.disposition?.default))) {
            const ee = Me[0];
            ee.track.metadata.disposition = {
              ...ee.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, Qe.N)(this.isFragmented);
        const ee = await this.mutex.acquire();
        try {
          for (const ee of this.trackDatas) "subtitle" === ee.type && "webvtt" === ee.track.source._codec && await this.processWebVTTCues(ee, 1 / 0), this.processTimestamps(ee);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          ee()
        }
      }
      async finalize() {
        const ee = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const Pe of this.trackDatas) Pe.closed = !0, "subtitle" === Pe.type && "webvtt" === Pe.track.source._codec && await this.processWebVTTCues(Pe, 1 / 0), this.processTimestamps(Pe);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const Pe of this.trackDatas) {
            await this.finalizeCurrentChunk(Pe);
            const ee = iP(Pe);
            if (ee > 0) {
              let Me = 0;
              for (const ee of Pe.samples) Me += ee.size;
              Pe.avgBitrate = Math.round(8 * Me / ee)
            } else Pe.avgBitrate = 0;
            let Me = 0,
              Be = 0,
              fe = 0;
            for (let Ee = 0; Ee < Pe.samples.length; Ee++) {
              const ee = Pe.samples[Ee];
              for (Be += ee.size; ee.decodeTimestamp - Pe.samples[Me].decodeTimestamp >= 1;) Be -= Pe.samples[Me].size, Me++;
              fe = Math.max(fe, Be)
            }
            if (Pe.maxBitrate = 8 * fe, null !== Pe.startTimestampOffset)
              for (let Ee = 0; Ee < Pe.samples.length; Ee++) {
                const ee = Pe.samples[Ee];
                ee.timestamp -= Pe.startTimestampOffset, ee.decodeTimestamp -= Pe.startTimestampOffset
              }
          }
        if ((0, Qe.N)(this.writer), (0, Qe.N)(this.boxWriter), "in-memory" === this.fastStart) {
          let ee;
          this.mdat = Ye(!1);
          for (let Pe = 0; Pe < 2; Pe++) {
            const Me = Te(this),
              Pe = this.boxWriter.measureBox(Me);
            ee = this.boxWriter.measureBox(this.mdat);
            let Be = this.writer.getPos() + Pe + ee;
            for (const fe of this.finalizedChunks) {
              fe.offset = Be;
              for (const {
                  data: Me
                }
                of fe.samples)(0, Qe.N)(Me), Be += Me.byteLength, ee += Me.byteLength
            }
            if (Be < 2 ** 32) break;
            ee >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const Me = Te(this);
          if (this.boxWriter.writeBox(Me), this.formatOptions.onMoov) {
            const {
              data: ee,
              start: Me
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ee, Me)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = ee, this.boxWriter.writeBox(this.mdat);
          for (const Pe of this.finalizedChunks)
            for (const ee of Pe.samples)(0, Qe.N)(ee.data), this.writer.write(ee.data), ee.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: ee,
              start: Me
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(ee, Me)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const ee = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(Ce()), this.boxWriter.writeBox(We(this, ee))
          } else {
            const ee = this.writer.getPos(),
              Pe = (Me = this.trackDatas, ye("mfra", void 0, [...Me.map(WM), YM()]));
            this.boxWriter.writeBox(Pe);
            const Be = this.writer.getPos() - ee;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(Be)
          }
        else {
          (0, Qe.N)(this.mdat);
          const ee = this.boxWriter.offsets.get(this.mdat);
          (0, Qe.N)(void 0 !== ee);
          const Me = this.writer.getPos() - ee;
          if (this.mdat.size = Me, this.mdat.largeSize = Me >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: ee,
              start: Me
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(ee, Me)
          }
          const Pe = Te(this);
          if ("reserve" === this.fastStart) {
            (0, Qe.N)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Pe);
            const ee = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: ee
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Pe);
          if (this.formatOptions.onMoov) {
            const {
              data: ee,
              start: Me
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ee, Me)
          }
        }
        var Me;
        ee()
      }
    }
    class mP {
      constructor(ee) {
        this.value = ee
      }
    }
    class OP {
      constructor(ee) {
        this.value = ee
      }
    }
    class RP {
      constructor(ee) {
        this.value = ee
      }
    }
    class uP {
      constructor(ee) {
        this.value = ee
      }
    }
    var ZP;
    ! function(ee) {
      ee[ee.EBML = 440786851] = "EBML", ee[ee.EBMLVersion = 17030] = "EBMLVersion", ee[ee.EBMLReadVersion = 17143] = "EBMLReadVersion", ee[ee.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", ee[ee.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", ee[ee.DocType = 17026] = "DocType", ee[ee.DocTypeVersion = 17031] = "DocTypeVersion", ee[ee.DocTypeReadVersion = 17029] = "DocTypeReadVersion", ee[ee.Void = 236] = "Void", ee[ee.Segment = 408125543] = "Segment", ee[ee.SeekHead = 290298740] = "SeekHead", ee[ee.Seek = 19899] = "Seek", ee[ee.SeekID = 21419] = "SeekID", ee[ee.SeekPosition = 21420] = "SeekPosition", ee[ee.Duration = 17545] = "Duration", ee[ee.Info = 357149030] = "Info", ee[ee.TimestampScale = 2807729] = "TimestampScale", ee[ee.MuxingApp = 19840] = "MuxingApp", ee[ee.WritingApp = 22337] = "WritingApp", ee[ee.Tracks = 374648427] = "Tracks", ee[ee.TrackEntry = 174] = "TrackEntry", ee[ee.TrackNumber = 215] = "TrackNumber", ee[ee.TrackUID = 29637] = "TrackUID", ee[ee.TrackType = 131] = "TrackType", ee[ee.FlagEnabled = 185] = "FlagEnabled", ee[ee.FlagDefault = 136] = "FlagDefault", ee[ee.FlagForced = 21930] = "FlagForced", ee[ee.FlagOriginal = 21934] = "FlagOriginal", ee[ee.FlagHearingImpaired = 21931] = "FlagHearingImpaired", ee[ee.FlagVisualImpaired = 21932] = "FlagVisualImpaired", ee[ee.FlagCommentary = 21935] = "FlagCommentary", ee[ee.FlagLacing = 156] = "FlagLacing", ee[ee.Name = 21358] = "Name", ee[ee.Language = 2274716] = "Language", ee[ee.LanguageBCP47 = 2274717] = "LanguageBCP47", ee[ee.CodecID = 134] = "CodecID", ee[ee.CodecPrivate = 25506] = "CodecPrivate", ee[ee.CodecDelay = 22186] = "CodecDelay", ee[ee.SeekPreRoll = 22203] = "SeekPreRoll", ee[ee.DefaultDuration = 2352003] = "DefaultDuration", ee[ee.Video = 224] = "Video", ee[ee.PixelWidth = 176] = "PixelWidth", ee[ee.PixelHeight = 186] = "PixelHeight", ee[ee.DisplayWidth = 21680] = "DisplayWidth", ee[ee.DisplayHeight = 21690] = "DisplayHeight", ee[ee.DisplayUnit = 21682] = "DisplayUnit", ee[ee.AlphaMode = 21440] = "AlphaMode", ee[ee.Audio = 225] = "Audio", ee[ee.SamplingFrequency = 181] = "SamplingFrequency", ee[ee.Channels = 159] = "Channels", ee[ee.BitDepth = 25188] = "BitDepth", ee[ee.SimpleBlock = 163] = "SimpleBlock", ee[ee.BlockGroup = 160] = "BlockGroup", ee[ee.Block = 161] = "Block", ee[ee.BlockAdditions = 30113] = "BlockAdditions", ee[ee.BlockMore = 166] = "BlockMore", ee[ee.BlockAdditional = 165] = "BlockAdditional", ee[ee.BlockAddID = 238] = "BlockAddID", ee[ee.BlockDuration = 155] = "BlockDuration", ee[ee.ReferenceBlock = 251] = "ReferenceBlock", ee[ee.Cluster = 524531317] = "Cluster", ee[ee.Timestamp = 231] = "Timestamp", ee[ee.Cues = 475249515] = "Cues", ee[ee.CuePoint = 187] = "CuePoint", ee[ee.CueTime = 179] = "CueTime", ee[ee.CueTrackPositions = 183] = "CueTrackPositions", ee[ee.CueTrack = 247] = "CueTrack", ee[ee.CueClusterPosition = 241] = "CueClusterPosition", ee[ee.Colour = 21936] = "Colour", ee[ee.MatrixCoefficients = 21937] = "MatrixCoefficients", ee[ee.TransferCharacteristics = 21946] = "TransferCharacteristics", ee[ee.Primaries = 21947] = "Primaries", ee[ee.Range = 21945] = "Range", ee[ee.Projection = 30320] = "Projection", ee[ee.ProjectionType = 30321] = "ProjectionType", ee[ee.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", ee[ee.ProjectionPosePitch = 30324] = "ProjectionPosePitch", ee[ee.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", ee[ee.Attachments = 423732329] = "Attachments", ee[ee.AttachedFile = 24999] = "AttachedFile", ee[ee.FileDescription = 18046] = "FileDescription", ee[ee.FileName = 18030] = "FileName", ee[ee.FileMediaType = 18016] = "FileMediaType", ee[ee.FileData = 18012] = "FileData", ee[ee.FileUID = 18094] = "FileUID", ee[ee.Chapters = 272869232] = "Chapters", ee[ee.Tags = 307544935] = "Tags", ee[ee.Tag = 29555] = "Tag", ee[ee.Targets = 25536] = "Targets", ee[ee.TargetTypeValue = 26826] = "TargetTypeValue", ee[ee.TargetType = 25546] = "TargetType", ee[ee.TagTrackUID = 25541] = "TagTrackUID", ee[ee.TagEditionUID = 25545] = "TagEditionUID", ee[ee.TagChapterUID = 25540] = "TagChapterUID", ee[ee.TagAttachmentUID = 25542] = "TagAttachmentUID", ee[ee.SimpleTag = 26568] = "SimpleTag", ee[ee.TagName = 17827] = "TagName", ee[ee.TagLanguage = 17530] = "TagLanguage", ee[ee.TagString = 17543] = "TagString", ee[ee.TagBinary = 17541] = "TagBinary", ee[ee.ContentEncodings = 28032] = "ContentEncodings", ee[ee.ContentEncoding = 25152] = "ContentEncoding", ee[ee.ContentEncodingOrder = 20529] = "ContentEncodingOrder", ee[ee.ContentEncodingScope = 20530] = "ContentEncodingScope", ee[ee.ContentCompression = 20532] = "ContentCompression", ee[ee.ContentCompAlgo = 16980] = "ContentCompAlgo", ee[ee.ContentCompSettings = 16981] = "ContentCompSettings", ee[ee.ContentEncryption = 20533] = "ContentEncryption"
    }(ZP || (ZP = {}));
    ZP.EBML, ZP.Segment, ZP.SeekHead, ZP.Info, ZP.Cluster, ZP.Tracks, ZP.Cues, ZP.Attachments, ZP.Chapters, ZP.Tags;
    const SP = ee => ee < 256 ? 1 : ee < 65536 ? 2 : ee < 1 << 24 ? 3 : ee < 2 ** 32 ? 4 : ee < 2 ** 40 ? 5 : 6,
      rP = ee => ee < 256n ? 1 : ee < 65536n ? 2 : ee < 1n << 24n ? 3 : ee < 1n << 32n ? 4 : ee < 1n << 40n ? 5 : ee < 1n << 48n ? 6 : ee < 1n << 56n ? 7 : 8,
      IP = ee => ee >= -64 && ee < 64 ? 1 : ee >= -8192 && ee < 8192 ? 2 : ee >= -1048576 && ee < 1 << 20 ? 3 : ee >= -(1 << 27) && ee < 1 << 27 ? 4 : ee >= -(2 ** 34) && ee < 2 ** 34 ? 5 : 6;
    class DP {
      constructor(ee) {
        this.writer = ee, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(ee) {
        this.helperView.setUint8(0, ee), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(ee) {
        this.helperView.setFloat32(0, ee, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(ee) {
        this.helperView.setFloat64(0, ee, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SP(ee),
          Pe = 0;
        switch (Me) {
          case 6:
            this.helperView.setUint8(Pe++, ee / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(Pe++, ee / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(Pe++, ee >> 24);
          case 3:
            this.helperView.setUint8(Pe++, ee >> 16);
          case 2:
            this.helperView.setUint8(Pe++, ee >> 8);
          case 1:
            this.helperView.setUint8(Pe++, ee);
            break;
          default:
            throw new Error("Bad unsigned int size " + Me)
        }
        this.writer.write(this.helper.subarray(0, Pe))
      }
      writeUnsignedBigInt(ee) {
        let Me = 0;
        for (let Pe = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rP(ee)) - 1; Pe >= 0; Pe--) this.helperView.setUint8(Me++, Number(ee >> BigInt(8 * Pe) & 0xffn));
        this.writer.write(this.helper.subarray(0, Me))
      }
      writeSignedInt(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IP(ee);
        ee < 0 && (ee += 2 ** (8 * Me)), this.writeUnsignedInt(ee, Me)
      }
      writeVarInt(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (ee => {
            if (ee < 127) return 1;
            if (ee < 16383) return 2;
            if (ee < 2097151) return 3;
            if (ee < 268435455) return 4;
            if (ee < 2 ** 35 - 1) return 5;
            if (ee < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + ee)
          })(ee),
          Pe = 0;
        switch (Me) {
          case 1:
            this.helperView.setUint8(Pe++, 128 | ee);
            break;
          case 2:
            this.helperView.setUint8(Pe++, 64 | ee >> 8), this.helperView.setUint8(Pe++, ee);
            break;
          case 3:
            this.helperView.setUint8(Pe++, 32 | ee >> 16), this.helperView.setUint8(Pe++, ee >> 8), this.helperView.setUint8(Pe++, ee);
            break;
          case 4:
            this.helperView.setUint8(Pe++, 16 | ee >> 24), this.helperView.setUint8(Pe++, ee >> 16), this.helperView.setUint8(Pe++, ee >> 8), this.helperView.setUint8(Pe++, ee);
            break;
          case 5:
            this.helperView.setUint8(Pe++, 8 | ee / 2 ** 32 & 7), this.helperView.setUint8(Pe++, ee >> 24), this.helperView.setUint8(Pe++, ee >> 16), this.helperView.setUint8(Pe++, ee >> 8), this.helperView.setUint8(Pe++, ee);
            break;
          case 6:
            this.helperView.setUint8(Pe++, 4 | ee / 2 ** 40 & 3), this.helperView.setUint8(Pe++, ee / 2 ** 32 | 0), this.helperView.setUint8(Pe++, ee >> 24), this.helperView.setUint8(Pe++, ee >> 16), this.helperView.setUint8(Pe++, ee >> 8), this.helperView.setUint8(Pe++, ee);
            break;
          default:
            throw new Error("Bad EBML varint size " + Me)
        }
        this.writer.write(this.helper.subarray(0, Pe))
      }
      writeAsciiString(ee) {
        this.writer.write(new Uint8Array(ee.split("").map((ee => ee.charCodeAt(0)))))
      }
      writeEBML(ee) {
        if (null !== ee)
          if (ee instanceof Uint8Array) this.writer.write(ee);
          else if (Array.isArray(ee))
          for (const Me of ee) this.writeEBML(Me);
        else if (this.offsets.set(ee, this.writer.getPos()), this.writeUnsignedInt(ee.id), Array.isArray(ee.data)) {
          const Me = this.writer.getPos(),
            Pe = -1 === ee.size ? 1 : ee.size ?? 4; - 1 === ee.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + Pe);
          const Be = this.writer.getPos();
          if (this.dataOffsets.set(ee, Be), this.writeEBML(ee.data), -1 !== ee.size) {
            const ee = this.writer.getPos() - Be,
              fe = this.writer.getPos();
            this.writer.seek(Me), this.writeVarInt(ee, Pe), this.writer.seek(fe)
          }
        } else if ("number" === typeof ee.data) {
          const Me = ee.size ?? SP(ee.data);
          this.writeVarInt(Me), this.writeUnsignedInt(ee.data, Me)
        } else if ("bigint" === typeof ee.data) {
          const Me = ee.size ?? rP(ee.data);
          this.writeVarInt(Me), this.writeUnsignedBigInt(ee.data, Me)
        } else if ("string" === typeof ee.data) this.writeVarInt(ee.data.length), this.writeAsciiString(ee.data);
        else if (ee.data instanceof Uint8Array) this.writeVarInt(ee.data.byteLength, ee.size), this.writer.write(ee.data);
        else if (ee.data instanceof mP) this.writeVarInt(4), this.writeFloat32(ee.data.value);
        else if (ee.data instanceof OP) this.writeVarInt(8), this.writeFloat64(ee.data.value);
        else if (ee.data instanceof RP) {
          const Me = ee.size ?? IP(ee.data.value);
          this.writeVarInt(Me), this.writeSignedInt(ee.data.value, Me)
        } else if (ee.data instanceof uP) {
          const Me = Qe.nd.encode(ee.data.value);
          this.writeVarInt(Me.length), this.writer.write(Me)
        } else(0, Qe.J)(ee.data)
      }
    }
    const bP = {
      avc: "V_MPEG4/ISO/AVC",
      hevc: "V_MPEGH/ISO/HEVC",
      vp8: "V_VP8",
      vp9: "V_VP9",
      av1: "V_AV1",
      prores: "V_PRORES",
      aac: "A_AAC",
      mp3: "A_MPEG/L3",
      opus: "A_OPUS",
      vorbis: "A_VORBIS",
      flac: "A_FLAC",
      ac3: "A_AC3",
      eac3: "A_EAC3",
      dts: "A_DTS",
      "pcm-u8": "A_PCM/INT/LIT",
      "pcm-s16": "A_PCM/INT/LIT",
      "pcm-s16be": "A_PCM/INT/BIG",
      "pcm-s24": "A_PCM/INT/LIT",
      "pcm-s24be": "A_PCM/INT/BIG",
      "pcm-s32": "A_PCM/INT/LIT",
      "pcm-s32be": "A_PCM/INT/BIG",
      "pcm-f32": "A_PCM/FLOAT/IEEE",
      "pcm-f64": "A_PCM/FLOAT/IEEE",
      webvtt: "S_TEXT/WEBVTT"
    };
    const vP = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class nP extends de {
      constructor(ee, Me) {
        super(ee), this.trackDatas = [], this.allTracksKnown = (0, Qe.Hc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = Me
      }
      async start() {
        const ee = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new DP(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const Me of this.output.tracks) Me.isVideoTrack() && Me.metadata.decoderConfig ? this.getVideoTrackData(Me, Me.metadata.primingPacket ?? null, {
          decoderConfig: Me.metadata.decoderConfig
        }) : Me.isAudioTrack() && Me.metadata.decoderConfig && this.getAudioTrackData(Me, Me.metadata.primingPacket ?? null, {
          decoderConfig: Me.metadata.decoderConfig
        });
        ee()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const ee = {
          id: ZP.EBML,
          data: [{
            id: ZP.EBMLVersion,
            data: 1
          }, {
            id: ZP.EBMLReadVersion,
            data: 1
          }, {
            id: ZP.EBMLMaxIDLength,
            data: 4
          }, {
            id: ZP.EBMLMaxSizeLength,
            data: 8
          }, {
            id: ZP.DocType,
            data: this.format instanceof CP ? "webm" : "matroska"
          }, {
            id: ZP.DocTypeVersion,
            data: 4
          }, {
            id: ZP.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(ee), this.format._options.onEbmlHeader) {
          const {
            data: ee,
            start: Me
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(ee, Me)
        }
      }
      maybeCreateSeekHead(ee) {
        if (this.format._options.appendOnly) return;
        const Me = new Uint8Array([28, 83, 187, 107]),
          Pe = new Uint8Array([21, 73, 169, 102]),
          Be = new Uint8Array([22, 84, 174, 107]),
          fe = new Uint8Array([25, 65, 164, 105]),
          Ee = new Uint8Array([18, 84, 195, 103]),
          Ne = {
            id: ZP.SeekHead,
            data: [{
              id: ZP.Seek,
              data: [{
                id: ZP.SeekID,
                data: Pe
              }, {
                id: ZP.SeekPosition,
                size: 5,
                data: ee ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: ZP.Seek,
              data: [{
                id: ZP.SeekID,
                data: Be
              }, {
                id: ZP.SeekPosition,
                size: 5,
                data: ee ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: ZP.Seek,
              data: [{
                id: ZP.SeekID,
                data: fe
              }, {
                id: ZP.SeekPosition,
                size: 5,
                data: ee ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: ZP.Seek,
              data: [{
                id: ZP.SeekID,
                data: Ee
              }, {
                id: ZP.SeekPosition,
                size: 5,
                data: ee ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: ZP.Seek,
              data: [{
                id: ZP.SeekID,
                data: Me
              }, {
                id: ZP.SeekPosition,
                size: 5,
                data: ee ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = Ne
      }
      createSegmentInfo() {
        const ee = {
          id: ZP.Duration,
          data: new OP(0)
        };
        this.segmentDuration = ee;
        const Me = {
          id: ZP.Info,
          data: [{
            id: ZP.TimestampScale,
            data: 1e6
          }, {
            id: ZP.MuxingApp,
            data: ue.c
          }, {
            id: ZP.WritingApp,
            data: ue.c
          }, this.format._options.appendOnly ? null : ee]
        };
        this.segmentInfo = Me
      }
      createTracks() {
        const ee = {
          id: ZP.Tracks,
          data: []
        };
        this.tracksElement = ee;
        for (const Me of this.trackDatas) {
          let Pe = bP[Me.track.source._codec];
          (0, Qe.N)(Pe), "audio" === Me.type && "dts" === Me.track.source._codec && ("dtse" === Me.info.decoderConfig.codec ? Pe = "A_DTS/EXPRESS" : "dtsl" === Me.info.decoderConfig.codec && (Pe = "A_DTS/LOSSLESS"));
          let Be = 0;
          if ("audio" === Me.type && "opus" === Me.track.source._codec) {
            Be = 8e7;
            const ee = Me.info.decoderConfig.description;
            if (ee) {
              const Me = (0, Qe.vd)(ee),
                Pe = (0, me.qb)(Me);
              Be = Math.round(Pe.preSkip / fe.l * 1e9)
            }
          }
          ee.data.push({
            id: ZP.TrackEntry,
            data: [{
              id: ZP.TrackNumber,
              data: Me.track.id
            }, {
              id: ZP.TrackUID,
              data: Me.track.id
            }, {
              id: ZP.TrackType,
              data: vP[Me.type]
            }, !1 === Me.track.metadata.disposition?.default ? {
              id: ZP.FlagDefault,
              data: 0
            } : null, Me.track.metadata.disposition?.forced ? {
              id: ZP.FlagForced,
              data: 1
            } : null, Me.track.metadata.disposition?.hearingImpaired ? {
              id: ZP.FlagHearingImpaired,
              data: 1
            } : null, Me.track.metadata.disposition?.visuallyImpaired ? {
              id: ZP.FlagVisualImpaired,
              data: 1
            } : null, Me.track.metadata.disposition?.original ? {
              id: ZP.FlagOriginal,
              data: 1
            } : null, Me.track.metadata.disposition?.commentary ? {
              id: ZP.FlagCommentary,
              data: 1
            } : null, {
              id: ZP.FlagLacing,
              data: 0
            }, {
              id: ZP.Language,
              data: Me.track.metadata.languageCode ?? Qe.D
            }, {
              id: ZP.CodecID,
              data: Pe
            }, Me.codecPrivate ? {
              id: ZP.CodecPrivate,
              data: (0, Qe.vd)(Me.codecPrivate)
            } : null, Be > 0 ? {
              id: ZP.SeekPreRoll,
              data: Be
            } : null, void 0 !== Me.track.metadata.name ? {
              id: ZP.Name,
              data: new uP(Me.track.metadata.name)
            } : null, "video" === Me.type ? this.videoSpecificTrackInfo(Me) : null, "audio" === Me.type ? this.audioSpecificTrackInfo(Me) : null, "subtitle" === Me.type ? this.subtitleSpecificTrackInfo(Me) : null]
          })
        }
      }
      videoSpecificTrackInfo(ee) {
        const {
          frameRate: Me,
          transformationMatrix: Pe
        } = ee.track.metadata, Be = [Me ? {
          id: ZP.DefaultDuration,
          data: 1e9 / Me
        } : null];
        let fe, Ee, Ne;
        if (Pe) {
          fe = (0, Qe.qb)(Pe);
          const ee = (0, Qe.wc)((0, Qe.Uc)(-fe), Pe);
          Ee = Math.sign(ee[0]), Ne = Math.sign(ee[4]), -1 === Ne && (Ne = 1, Ee = -Ee, fe = (0, Qe.zc)(fe + 180))
        } else fe = ee.track.metadata.rotation ?? 0, Ee = ee.track.metadata.flip ? -1 : 1, Ne = 1;
        const Fe = fe ? (0, Qe.zc)(-1 === Ee ? fe : -fe) : 0,
          ge = Math.round(Math.acos(Ee) * Qe.v),
          Ue = Math.round(Math.acos(Ne) * Qe.v),
          Ke = !!ee.info.aspectRatio && ee.info.aspectRatio.num * ee.info.height !== ee.info.aspectRatio.den * ee.info.width,
          ke = ee.info.decoderConfig.colorSpace,
          ie = {
            id: ZP.Video,
            data: [{
              id: ZP.PixelWidth,
              data: ee.info.width
            }, {
              id: ZP.PixelHeight,
              data: ee.info.height
            }, Ke ? {
              id: ZP.DisplayWidth,
              data: ee.info.aspectRatio.num
            } : null, Ke ? {
              id: ZP.DisplayHeight,
              data: ee.info.aspectRatio.den
            } : null, Ke ? {
              id: ZP.DisplayUnit,
              data: 3
            } : null, ee.info.alphaMode ? {
              id: ZP.AlphaMode,
              data: 1
            } : null, (0, Qe.fb)(ke) ? null : {
              id: ZP.Colour,
              data: [{
                id: ZP.MatrixCoefficients,
                data: null != ke?.matrix ? Qe.s[ke.matrix] : 2
              }, {
                id: ZP.TransferCharacteristics,
                data: null != ke?.transfer ? Qe.z[ke.transfer] : 2
              }, {
                id: ZP.Primaries,
                data: null != ke?.primaries ? Qe.g[ke.primaries] : 2
              }, {
                id: ZP.Range,
                data: null != ke?.fullRange ? ke.fullRange ? 2 : 1 : 0
              }]
            }, Fe || ge || Ue ? {
              id: ZP.Projection,
              data: [{
                id: ZP.ProjectionType,
                data: 0
              }, ge ? {
                id: ZP.ProjectionPoseYaw,
                data: new mP(ge)
              } : null, Ue ? {
                id: ZP.ProjectionPosePitch,
                data: new mP(Ue)
              } : null, Fe ? {
                id: ZP.ProjectionPoseRoll,
                data: new mP((Fe + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return Be.push(ie), Be
      }
      audioSpecificTrackInfo(ee) {
        const Me = fe.p.includes(ee.track.source._codec) ? (0, fe.W)(ee.track.source._codec) : null;
        return [{
          id: ZP.Audio,
          data: [{
            id: ZP.SamplingFrequency,
            data: new mP(ee.info.sampleRate)
          }, {
            id: ZP.Channels,
            data: ee.info.numberOfChannels
          }, Me ? {
            id: ZP.BitDepth,
            data: 8 * Me.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(ee) {
        return []
      }
      maybeCreateTags() {
        const ee = [],
          Me = (Me, Pe) => {
            ee.push({
              id: ZP.SimpleTag,
              data: [{
                id: ZP.TagName,
                data: new uP(Me)
              }, "string" === typeof Pe ? {
                id: ZP.TagString,
                data: new uP(Pe)
              } : {
                id: ZP.TagBinary,
                data: Pe
              }]
            })
          },
          Pe = this.output._metadataTags,
          Be = new Set;
        for (const {
            key: fe,
            value: Ee
          }
          of(0, Qe.ic)(Pe)) switch (fe) {
          case "title":
            Me("TITLE", Ee), Be.add("TITLE");
            break;
          case "description":
            Me("DESCRIPTION", Ee), Be.add("DESCRIPTION");
            break;
          case "artist":
            Me("ARTIST", Ee), Be.add("ARTIST");
            break;
          case "album":
            Me("ALBUM", Ee), Be.add("ALBUM");
            break;
          case "albumArtist":
            Me("ALBUM_ARTIST", Ee), Be.add("ALBUM_ARTIST");
            break;
          case "genre":
            Me("GENRE", Ee), Be.add("GENRE");
            break;
          case "beatsPerMinute":
            Me("BPM", Ee.toString()), Be.add("BPM");
            break;
          case "comment":
            Me("COMMENT", Ee), Be.add("COMMENT");
            break;
          case "lyrics":
            Me("LYRICS", Ee), Be.add("LYRICS");
            break;
          case "date":
            Me("DATE", Ee.toISOString().slice(0, 10)), Be.add("DATE");
            break;
          case "trackNumber":
            Me("PART_NUMBER", void 0 !== Pe.tracksTotal ? `${Ee}/${Pe.tracksTotal}` : Ee.toString()), Be.add("PART_NUMBER");
            break;
          case "discNumber":
            Me("DISC", void 0 !== Pe.discsTotal ? `${Ee}/${Pe.discsTotal}` : Ee.toString()), Be.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, Qe.J)(fe)
        }
        if (Pe.raw)
          for (const fe in Pe.raw) {
            const ee = Pe.raw[fe];
            null == ee || Be.has(fe) || ("string" === typeof ee || ee instanceof Uint8Array) && Me(fe, ee)
          }
        0 !== ee.length && (this.tagsElement = {
          id: ZP.Tags,
          data: [{
            id: ZP.Tag,
            data: [{
              id: ZP.Targets,
              data: [{
                id: ZP.TargetTypeValue,
                data: 50
              }, {
                id: ZP.TargetType,
                data: "MOVIE"
              }]
            }, ...ee]
          }]
        })
      }
      maybeCreateAttachments() {
        const ee = this.output._metadataTags,
          Me = [],
          Pe = new Set,
          Be = ee.images ?? [];
        for (const fe of Be) {
          let ee, Be = fe.name;
          if (void 0 === Be) {
            Be = ("coverFront" === fe.kind ? "cover" : "coverBack" === fe.kind ? "back" : "image") + ((0, Qe.yb)(fe.mimeType) ?? "")
          }
          for (;;) {
            ee = 0n;
            for (let Me = 0; Me < 8; Me++) ee <<= 8n, ee |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== ee && !Pe.has(ee)) break
          }
          Pe.add(ee), Me.push({
            id: ZP.AttachedFile,
            data: [void 0 !== fe.description ? {
              id: ZP.FileDescription,
              data: new uP(fe.description)
            } : null, {
              id: ZP.FileName,
              data: new uP(Be)
            }, {
              id: ZP.FileMediaType,
              data: fe.mimeType
            }, {
              id: ZP.FileData,
              data: fe.data
            }, {
              id: ZP.FileUID,
              data: ee
            }]
          })
        }
        for (const [fe, Ee] of Object.entries(ee.raw ?? {})) {
          if (!(Ee instanceof ie.e)) continue;
          /^\d+$/.test(fe) && (Be.find((ee => ee.mimeType === Ee.mimeType && (0, Qe.xd)(ee.data, Ee.data))) || Me.push({
            id: ZP.AttachedFile,
            data: [void 0 !== Ee.description ? {
              id: ZP.FileDescription,
              data: new uP(Ee.description)
            } : null, {
              id: ZP.FileName,
              data: new uP(Ee.name ?? "")
            }, {
              id: ZP.FileMediaType,
              data: Ee.mimeType ?? ""
            }, {
              id: ZP.FileData,
              data: Ee.data
            }, {
              id: ZP.FileUID,
              data: BigInt(fe)
            }]
          }))
        }
        0 !== Me.length && (this.attachmentsElement = {
          id: ZP.Attachments,
          data: Me
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const ee = {
          id: ZP.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = ee, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(ee), this.format._options.onSegmentHeader) {
          const {
            data: ee,
            start: Me
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(ee, Me)
        }
      }
      createCues() {
        this.cues = {
          id: ZP.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, Qe.N)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const ee of this.output.tracks)
          if (!ee.source._closed && !this.trackDatas.some((Me => Me.track === ee))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const ee = this.trackDatas.map((ee => {
          if ("video" === ee.type) return ee.info.decoderConfig.codec;
          if ("audio" === ee.type) return ee.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [ee.track.source._codec]
        }));
        return (ee => {
          let Me = (ee.hasVideo ? "video/" : ee.hasAudio ? "audio/" : "application/") + (ee.isWebM ? "webm" : "x-matroska");
          ee.codecStrings.length > 0 && (Me += `; codecs="${[...new Set(ee.codecStrings.filter(Boolean))].join(", ")}"`);
          return Me
        })({
          isWebM: this.format instanceof CP,
          hasVideo: this.trackDatas.some((ee => "video" === ee.type)),
          hasAudio: this.trackDatas.some((ee => "audio" === ee.type)),
          codecStrings: ee
        })
      }
      getVideoTrackData(ee, Me, Pe) {
        const Be = this.trackDatas.find((Me => Me.track === ee));
        if (Be) return Be;
        (0, fe.bb)(Pe, ee.source._codec), (0, Qe.N)(Pe), (0, Qe.N)(Pe.decoderConfig), (0, Qe.N)(void 0 !== Pe.decoderConfig.codedWidth), (0, Qe.N)(void 0 !== Pe.decoderConfig.codedHeight);
        const Ee = Pe.decoderConfig.displayAspectWidth,
          Ne = Pe.decoderConfig.displayAspectHeight,
          Fe = void 0 === Ee || void 0 === Ne ? null : (0, Qe.hd)({
            num: Ee,
            den: Ne
          }),
          ge = {
            track: ee,
            type: "video",
            info: {
              width: Pe.decoderConfig.codedWidth,
              height: Pe.decoderConfig.codedHeight,
              aspectRatio: Fe,
              decoderConfig: Pe.decoderConfig,
              alphaMode: ee.metadata.canBeTransparent || (Me ? !!Me.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: Pe.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === ee.source._codec ? ge.codecPrivate = new Uint8Array((0, fe.O)(ge.info.decoderConfig.codec)) : "av1" === ee.source._codec ? ge.codecPrivate = new Uint8Array((0, fe.K)(ge.info.decoderConfig.codec)) : "prores" === ee.source._codec && (ge.codecPrivate = Qe.nd.encode(Pe.decoderConfig.codec)), this.trackDatas.push(ge), this.trackDatas.sort(((ee, Me) => ee.track.id - Me.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), ge
      }
      getAudioTrackData(ee, Me, Pe) {
        const Ee = this.trackDatas.find((Me => Me.track === ee));
        if (Ee) return Ee;
        (0, fe.X)(Pe, ee.source._codec), (0, Qe.N)(Pe), (0, Qe.N)(Pe.decoderConfig);
        const Ne = {
          ...Pe.decoderConfig
        };
        let ge = !1;
        if ("aac" === ee.source._codec && !Ne.description) {
          if (!Me) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const ee = gP(Fe.tempFromBytes(Me.data));
          if (!ee) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const Pe = Be.f[ee.samplingFrequencyIndex],
            fe = Be.d[ee.channelConfiguration];
          if (void 0 === Pe || void 0 === fe) throw new Error("Invalid ADTS frame header.");
          Ne.description = (0, Be.i)({
            objectType: ee.objectType,
            outputSampleRate: Pe,
            outputNumberOfChannels: fe
          }), ge = !0
        }
        const Ue = {
          track: ee,
          type: "audio",
          info: {
            numberOfChannels: Pe.decoderConfig.numberOfChannels,
            sampleRate: Pe.decoderConfig.sampleRate,
            decoderConfig: Ne,
            requiresAdtsStripping: ge
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Ne.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(Ue), this.trackDatas.sort(((ee, Me) => ee.track.id - Me.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Ue
      }
      getSubtitleTrackData(ee, Me) {
        const Pe = this.trackDatas.find((Me => Me.track === ee));
        if (Pe) return Pe;
        (0, fe._)(Me), (0, Qe.N)(Me), (0, Qe.N)(Me.config);
        const Be = {
          track: ee,
          type: "subtitle",
          info: {
            config: Me.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Qe.nd.encode(Me.config.description),
          closed: !1
        };
        return this.trackDatas.push(Be), this.trackDatas.sort(((ee, Me) => ee.track.id - Me.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Be
      }
      async addEncodedVideoPacket(ee, Me, Pe) {
        const Be = await this.mutex.acquire();
        try {
          const Be = this.getVideoTrackData(ee, Me, Pe);
          Be.info.alphaMode ??= !!Me.sideData.alpha;
          let fe = Me.data;
          if ("prores" === ee.source._codec) {
            if (fe.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            fe = fe.subarray(8)
          }
          const Ee = "key" === Me.type;
          this.validateTimestamp(Be.track, Me.timestamp, Ee);
          let Ne = Me.timestamp,
            Fe = Me.duration;
          void 0 !== ee.metadata.frameRate && (Ne = (0, Qe.Wc)(Ne, ee.metadata.frameRate), Fe = (0, Qe.Wc)(Fe, ee.metadata.frameRate));
          const ge = Be.info.alphaMode ? Me.sideData.alpha ?? null : null,
            Ue = this.createInternalChunk(fe, Ne, Fe, Me.type, ge);
          "vp9" === ee.source._codec && this.fixVP9ColorSpace(Be, Ue), Be.chunkQueue.push(Ue), await this.interleaveChunks()
        } finally {
          Be()
        }
      }
      async addEncodedAudioPacket(ee, Me, Pe) {
        const Be = await this.mutex.acquire();
        try {
          const Be = this.getAudioTrackData(ee, Me, Pe);
          let fe = Me.data;
          if (Be.info.requiresAdtsStripping) {
            const ee = gP(Fe.tempFromBytes(fe));
            if (!ee) throw new Error("Expected ADTS frame, didn't get one.");
            const Me = null === ee.crcCheck ? 7 : 9;
            fe = fe.subarray(Me)
          }
          const Ee = "key" === Me.type;
          this.validateTimestamp(Be.track, Me.timestamp, Ee);
          const Ne = this.createInternalChunk(fe, Me.timestamp, Me.duration, Me.type);
          Be.chunkQueue.push(Ne), await this.interleaveChunks()
        } finally {
          Be()
        }
      }
      async addSubtitleCue(ee, Me, Pe) {
        const Be = await this.mutex.acquire();
        try {
          const Be = this.getSubtitleTrackData(ee, Pe);
          this.validateTimestamp(Be.track, Me.timestamp, !0);
          let fe = Me.text;
          const Ee = Math.round(1e3 * Me.timestamp);
          Re.j.lastIndex = 0, fe = fe.replace(Re.j, (ee => {
            const Me = (0, Re.k)(ee.slice(1, -1)) - Ee;
            return `<${(0,Re.g)(Me)}>`
          }));
          const Ne = Qe.nd.encode(fe),
            Fe = `${Me.settings??""}\n${Me.identifier??""}\n${Me.notes??""}`,
            ge = this.createInternalChunk(Ne, Me.timestamp, Me.duration, "key", Fe.trim() ? Qe.nd.encode(Fe) : null);
          Be.chunkQueue.push(ge), await this.interleaveChunks()
        } finally {
          Be()
        }
      }
      async interleaveChunks() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (ee || this.allTracksAreKnown()) {
          ee: for (;;) {
            let Me = null,
              Pe = 1 / 0;
            for (const fe of this.trackDatas) {
              if (!ee && 0 === fe.chunkQueue.length && !fe.closed) break ee;
              fe.chunkQueue.length > 0 && fe.chunkQueue[0].timestamp < Pe && (Me = fe, Pe = fe.chunkQueue[0].timestamp)
            }
            if (!Me) break;
            const Be = Me.chunkQueue.shift();
            this.writeBlock(Me, Be)
          }
          ee || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(ee, Me) {
        if ("key" !== Me.type) return;
        if (!ee.info.decoderConfig.colorSpace || !ee.info.decoderConfig.colorSpace.matrix) return;
        const Pe = new Oe.b(Me.data);
        Pe.skipBits(2);
        const Be = Pe.readBits(1),
          fe = (Pe.readBits(1) << 1) + Be;
        3 === fe && Pe.skipBits(1);
        if (Pe.readBits(1)) return;
        if (0 !== Pe.readBits(1)) return;
        Pe.skipBits(2);
        if (4817730 !== Pe.readBits(24)) return;
        fe >= 2 && Pe.skipBits(1);
        const Ee = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [ee.info.decoderConfig.colorSpace.matrix];
        (0, Qe.Fd)(Me.data, Pe.pos, Pe.pos + 3, Ee)
      }
      createInternalChunk(ee, Me, Pe, Be) {
        return {
          data: ee,
          type: Be,
          timestamp: Me,
          duration: Pe,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(ee, Me) {
        this.segment || this.createSegment();
        const Pe = Math.round(1e3 * Me.timestamp),
          Be = this.trackDatas.every((Pe => {
            if (ee === Pe) return "key" === Me.type;
            const Be = Pe.chunkQueue[0];
            return Be ? "key" === Be.type : Pe.closed
          }));
        let fe = !1;
        if (this.currentCluster) {
          (0, Qe.N)(null !== this.currentClusterStartMsTimestamp), (0, Qe.N)(null !== this.currentClusterMaxMsTimestamp);
          const ee = Pe - this.currentClusterStartMsTimestamp;
          fe = Be && Pe > this.currentClusterMaxMsTimestamp && ee >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || ee > 32767
        } else fe = !0;
        fe && this.createNewCluster(Pe);
        const Ee = Pe - this.currentClusterStartMsTimestamp;
        if (Ee < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const ee = this.format instanceof CP ? "WebM" : "Matroska";
            Ne.d._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${ee}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const Fe = new Uint8Array(4),
          ge = new DataView(Fe.buffer);
        ge.setUint8(0, 128 | ee.track.id), ge.setInt16(1, Ee, !1);
        const Ue = Math.round(1e3 * Me.duration);
        if (!!Me.additions || "subtitle" === ee.type) {
          const Be = {
            id: ZP.BlockGroup,
            data: [{
              id: ZP.Block,
              data: [Fe, Me.data]
            }, "delta" === Me.type ? {
              id: ZP.ReferenceBlock,
              data: new RP(ee.lastWrittenMsTimestamp - Pe)
            } : null, Me.additions ? {
              id: ZP.BlockAdditions,
              data: [{
                id: ZP.BlockMore,
                data: [{
                  id: ZP.BlockAddID,
                  data: 1
                }, {
                  id: ZP.BlockAdditional,
                  data: Me.additions
                }]
              }]
            } : null, Ue > 0 ? {
              id: ZP.BlockDuration,
              data: Ue
            } : null]
          };
          this.ebmlWriter.writeEBML(Be)
        } else {
          ge.setUint8(3, Number("key" === Me.type) << 7);
          const ee = {
            id: ZP.SimpleBlock,
            data: [Fe, Me.data]
          };
          this.ebmlWriter.writeEBML(ee)
        }
        this.startTimestamp = Math.min(this.startTimestamp, Pe), this.endTimestamp = Math.max(this.endTimestamp, Pe + Ue), ee.lastWrittenMsTimestamp = Pe, this.trackDatasInCurrentCluster.has(ee) || this.trackDatasInCurrentCluster.set(ee, {
          firstMsTimestamp: Pe
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, Pe)
      }
      createNewCluster(ee) {
        ee = Math.max(0, ee), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: ZP.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: ZP.Timestamp,
            data: ee
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = ee, this.currentClusterMaxMsTimestamp = ee, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, Qe.N)(this.currentCluster), !this.format._options.appendOnly) {
          const ee = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            Me = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(ee, 5), this.writer.seek(Me)
        }
        if (this.format._options.onCluster) {
          (0, Qe.N)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: ee,
            start: Me
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(ee, Me, this.currentClusterStartMsTimestamp / 1e3)
        }
        const ee = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          Me = new Map;
        for (const [Be, {
            firstMsTimestamp: fe
          }] of this.trackDatasInCurrentCluster) Me.has(fe) || Me.set(fe, []), Me.get(fe).push(Be);
        const Pe = [...Me.entries()].sort(((ee, Me) => ee[0] - Me[0]));
        for (const [Be, fe] of Pe)(0, Qe.N)(this.cues), this.cues.data.push({
          id: ZP.CuePoint,
          data: [{
            id: ZP.CueTime,
            data: Math.max(0, Be)
          }, ...fe.map((Me => ({
            id: ZP.CueTrackPositions,
            data: [{
              id: ZP.CueTrack,
              data: Me.track.id
            }, {
              id: ZP.CueClusterPosition,
              data: ee
            }]
          })))]
        })
      }
      async onTrackClose(ee) {
        const Me = await this.mutex.acquire(),
          Pe = this.trackDatas.find((Me => Me.track === ee));
        Pe && (Pe.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), Me()
      }
      async finalize() {
        const ee = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const Me of this.trackDatas) Me.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, Qe.N)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const ee = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(ee, 6);
          const Me = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new OP(Me), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, Qe.N)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        ee()
      }
    }
    const AP = new Uint32Array(256);
    for (let WP = 0; WP < 256; WP++) {
      let ee = WP << 24;
      for (let Me = 0; Me < 8; Me++) ee = 2147483648 & ee ? ee << 1 ^ 79764919 : ee << 1;
      AP[WP] = ee >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const aP = new Uint32Array(256);
    for (let WP = 0; WP < 256; WP++) {
      let ee = WP << 24;
      for (let Me = 0; Me < 8; Me++) ee = 2147483648 & ee ? ee << 1 ^ 79764919 : ee << 1;
      aP[WP] = ee >>> 0 & 4294967295
    }
    const oP = ee => {
        let Me = 4294967295;
        for (let Pe = 0; Pe < ee.length; Pe++) {
          const Be = ee[Pe];
          Me = (Me << 8 ^ aP[Me >>> 24 ^ Be]) >>> 0
        }
        return Me
      },
      wP = new Uint8Array(16);
    {
      const ee = (0, Qe.ud)(wP);
      wP[0] = 0, ee.setUint16(1, 45069, !1), ee.setUint16(3, 1, !1), wP[5] = 193, wP[6] = 0, wP[7] = 0, ee.setUint16(8, 1, !1), ee.setUint16(10, 61440, !1), ee.setUint32(12, oP(wP.subarray(0, 12)), !1)
    }
    var JP;
    Pe(42647);
    ! function(ee) {
      ee[ee.PCM = 1] = "PCM", ee[ee.IEEE_FLOAT = 3] = "IEEE_FLOAT", ee[ee.ALAW = 6] = "ALAW", ee[ee.MULAW = 7] = "MULAW", ee[ee.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(JP || (JP = {}));
    Pe(42654), Pe(42658), Pe(42566);
    class XP {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((ee => fe.w.includes(ee)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((ee => fe.e.includes(ee)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((ee => fe.s.includes(ee)))
      }
      _codecUnsupportedHint(ee) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class lP extends XP {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!ee || "object" !== typeof ee) throw new TypeError("options must be an object.");
        if (void 0 !== ee.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(ee.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== ee.minimumFragmentDuration && (!(0, Qe.Ub)(ee.minimumFragmentDuration) || ee.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== ee.onFtyp && "function" !== typeof ee.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== ee.onMoov && "function" !== typeof ee.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== ee.onMdat && "function" !== typeof ee.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== ee.onMoof && "function" !== typeof ee.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== ee.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(ee.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = ee
      }
      getSupportedTrackCounts() {
        const ee = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: ee
          },
          audio: {
            min: 0,
            max: ee
          },
          subtitle: {
            min: 0,
            max: ee
          },
          total: {
            min: 0,
            max: ee
          }
        }
      }
      get supportsVideoTransformationMetadata() {
        return !0
      }
      get supportsTimestampedMediaData() {
        return !0
      }
      get negativeTimestampSupport() {
        return "full"
      }
      _createMuxer(ee) {
        return new dP(ee, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class GP extends lP {
      constructor(ee) {
        super(ee)
      }
      get _name() {
        return "MP4"
      }
      get fileExtension() {
        return ".mp4"
      }
      get mimeType() {
        return "video/mp4"
      }
      getSupportedCodecs() {
        return [...fe.w, ...fe.j, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...fe.s]
      }
      _codecUnsupportedHint(ee) {
        return (new yP).getSupportedCodecs().includes(ee) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class VP extends lP {
      constructor(ee) {
        super(ee)
      }
      get _name() {
        return "CMAF"
      }
      get fileExtension() {
        return ".m4s"
      }
      get mimeType() {
        return "video/mp4"
      }
      getSupportedCodecs() {
        return [...fe.w, ...fe.j, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...fe.s]
      }
    }
    class yP extends lP {
      constructor(ee) {
        super(ee)
      }
      get _name() {
        return "MOV"
      }
      get fileExtension() {
        return ".mov"
      }
      get mimeType() {
        return "video/quicktime"
      }
      getSupportedCodecs() {
        return [...fe.w, ...fe.e]
      }
      _codecUnsupportedHint(ee) {
        return (new GP).getSupportedCodecs().includes(ee) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class LP extends XP {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!ee || "object" !== typeof ee) throw new TypeError("options must be an object.");
        if (void 0 !== ee.appendOnly && "boolean" !== typeof ee.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== ee.minimumClusterDuration && (!(0, Qe.Ub)(ee.minimumClusterDuration) || ee.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== ee.onEbmlHeader && "function" !== typeof ee.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== ee.onSegmentHeader && "function" !== typeof ee.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== ee.onCluster && "function" !== typeof ee.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = ee
      }
      _createMuxer(ee) {
        return new nP(ee, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const ee = 127;
        return {
          video: {
            min: 0,
            max: ee
          },
          audio: {
            min: 0,
            max: ee
          },
          subtitle: {
            min: 0,
            max: ee
          },
          total: {
            min: 0,
            max: ee
          }
        }
      }
      get fileExtension() {
        return ".mkv"
      }
      get mimeType() {
        return "video/x-matroska"
      }
      getSupportedCodecs() {
        return [...fe.w, ...fe.j, ...fe.p.filter((ee => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(ee))), ...fe.s]
      }
      get supportsVideoTransformationMetadata() {
        return !1
      }
      get supportsTimestampedMediaData() {
        return !0
      }
      get negativeTimestampSupport() {
        return "prefer-non-negative"
      }
    }
    class CP extends LP {
      constructor(ee) {
        super(ee)
      }
      getSupportedCodecs() {
        return [...fe.w.filter((ee => ["vp8", "vp9", "av1"].includes(ee))), ...fe.e.filter((ee => ["opus", "vorbis"].includes(ee))), ...fe.s]
      }
      get _name() {
        return "WebM"
      }
      get fileExtension() {
        return ".webm"
      }
      get mimeType() {
        return "video/webm"
      }
      _codecUnsupportedHint(ee) {
        return (new LP).getSupportedCodecs().includes(ee) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  42566: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ze
    });
    var Be = Pe(42571),
      fe = Pe(42577),
      Ee = Pe(42582),
      Ne = Pe(42658),
      Qe = Pe(42631),
      Fe = Pe(42629),
      ge = Pe(42613),
      Ue = Pe(42647),
      Ke = Pe(42597);
    const ke = ["video", "audio", "subtitle"];
    class ie {
      constructor(ee, Me, Pe, Be, fe) {
        this.id = ee, this.output = Me, this.type = Pe, this.source = Be, this.metadata = fe
      }
      isVideoTrack() {
        return "video" === this.type
      }
      isAudioTrack() {
        return "audio" === this.type
      }
      isSubtitleTrack() {
        return "subtitle" === this.type
      }
      canBePairedWith(ee) {
        if (!(ee instanceof ie)) throw new TypeError("other must be an OutputTrack.");
        if (this === ee) return !1;
        const Me = (0, Be.qd)(this.metadata.group),
          Pe = (0, Be.qd)(ee.metadata.group);
        for (const Be of Me) {
          if (this.type !== ee.type && Pe.some((ee => Be === ee))) return !0;
          if (Pe.some((ee => Be._pairedGroups.has(ee)))) return !0
        }
        return !1
      }
    }
    class de extends ie {
      constructor(ee, Me, Pe, Be) {
        super(ee, Me, "video", Pe, Be)
      }
    }
    class me extends ie {
      constructor(ee, Me, Pe, Be) {
        super(ee, Me, "audio", Pe, Be)
      }
    }
    class Oe extends ie {
      constructor(ee, Me, Pe, Be) {
        super(ee, Me, "subtitle", Pe, Be)
      }
    }
    class Re {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(ee) {
        if (!(ee instanceof Re)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === ee) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(ee), ee._pairedGroups.add(this)
      }
    }
    const ue = ee => {
      if (!ee || "object" !== typeof ee) throw new TypeError("metadata must be an object.");
      if (void 0 !== ee.languageCode && !(0, Be.Mb)(ee.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== ee.name && "string" !== typeof ee.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== ee.disposition && (0, fe.p)(ee.disposition), void 0 !== ee.maximumPacketCount && (!Number.isInteger(ee.maximumPacketCount) || ee.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== ee.bitrate && (!Number.isFinite(ee.bitrate) || ee.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== ee.averageBitrate && (!Number.isFinite(ee.averageBitrate) || ee.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== ee.group && !(ee.group instanceof Re) && (!Array.isArray(ee.group) || ee.group.some((ee => !(ee instanceof Re))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class Ze extends Be.m {
      get target() {
        const ee = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(ee);
        const Me = this._getRootTarget();
        if ((0, Be._b)(Me)) throw new TypeError(ee);
        return Me
      }
      constructor(ee) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new Re, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new Be.c, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !ee || "object" !== typeof ee) throw new TypeError("options must be an object.");
        if (!(ee.format instanceof Ee.i)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(ee.target instanceof Qe.j || ee.target instanceof Qe.i)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (ee.target instanceof Qe.j && this._rememberTarget(ee.target), void 0 !== ee.initTarget && !(ee.initTarget instanceof Qe.j) && "function" !== typeof ee.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== ee.onFinalize && "function" !== typeof ee.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = ee.format, this.DK = ee.target, this._onFinalize = ee.onFinalize ?? null, this._initTarget = ee.initTarget ?? null, this._initTarget instanceof Qe.j && this._rememberTarget(this._initTarget), this._muxer = ee.format._createMuxer(this)
      }
      _getTargetValidated(ee) {
        (0, Be.N)(this.DK instanceof Qe.i);
        const Me = this.DK.getTarget(ee),
          Pe = ee => {
            if (!(ee instanceof Qe.j)) throw new TypeError("getTarget must return a Target.");
            return ee
          };
        return (0, Be._b)(Me) ? Me.then(Pe) : Pe(Me)
      }
      async _getTarget(ee) {
        (0, Be.N)(this.DK instanceof Qe.i);
        const Me = await this._getTargetValidated(ee);
        return this._emit("target", {
          target: Me,
          request: ee,
          isRoot: ee.isRoot
        }), "canceled" === this.state ? await Me._close() : this._rememberTarget(Me), Me
      }
      _rememberTarget(ee) {
        this._unfinalizedTargets.add(ee), ee.on("finalized", (() => this._unfinalizedTargets.delete(ee)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, Be.N)(null !== this._initTarget), this._initTarget instanceof Qe.j) return this._initTarget;
        const ee = await this._initTarget();
        return "canceled" === this.state ? await ee._close() : this._rememberTarget(ee), ee
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.DK instanceof Qe.j) return this._emit("target", {
          target: this.DK,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.DK, this.DK;
        const ee = {
            path: this.DK.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          Me = this._getTargetValidated(ee),
          Pe = Me => ("canceled" === this.state ? Me._close() : this._rememberTarget(Me), this._emit("target", {
            target: Me,
            request: ee,
            isRoot: !0
          }), this._rootTarget = Me, Me);
        return (0, Be._b)(Me) ? this._rootTargetPromise = Me.then(Pe) : Pe(Me)
      }
      _getRootWriter(ee) {
        return this._rootWriterPromise ??= (async () => {
          const Me = await this._getRootTarget(),
            Pe = new Fe.d(Me, "boolean" === typeof ee ? ee : ee(Me));
          return Pe.start(), Pe
        })()
      }
      addVideoTrack(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ee instanceof Ne.l)) throw new TypeError("source must be a VideoSource.");
        if (ue(Me), void 0 !== Me.rotation && ![0, 90, 180, 270].includes(Me.rotation)) throw new TypeError(`Invalid video rotation: ${Me.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== Me.flip && "boolean" !== typeof Me.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== Me.transformationMatrix && (!Array.isArray(Me.transformationMatrix) || 9 !== Me.transformationMatrix.length || !Me.transformationMatrix.every((ee => Number.isFinite(ee))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== Me.frameRate && (!Number.isFinite(Me.frameRate) || Me.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${Me.frameRate}. Must be a positive number.`);
        if (void 0 !== Me.hasOnlyKeyPackets && "boolean" !== typeof Me.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== Me.canBeTransparent && "boolean" !== typeof Me.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== Me.decoderConfig && (0, Ke.bb)({
            decoderConfig: Me.decoderConfig
          }, ee._codec), void 0 !== Me.primingPacket) {
          if (!(Me.primingPacket instanceof Ue.b)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === Me.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const Pe = {
          ...Me
        };
        return Pe.group ??= this.defaultTrackGroup, this._addTrack(new de(this.tracks.length + 1, this, ee, Pe))
      }
      addAudioTrack(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ee instanceof Ne.b)) throw new TypeError("source must be an AudioSource.");
        if (ue(Me), void 0 !== Me.decoderConfig && (0, Ke.X)({
            decoderConfig: Me.decoderConfig
          }, ee._codec), void 0 !== Me.primingPacket) {
          if (!(Me.primingPacket instanceof Ue.b)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === Me.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const Pe = {
          ...Me
        };
        return Pe.group ??= this.defaultTrackGroup, this._addTrack(new me(this.tracks.length + 1, this, ee, Pe))
      }
      addSubtitleTrack(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ee instanceof Ne.h)) throw new TypeError("source must be a SubtitleSource.");
        ue(Me);
        const Pe = {
          ...Me
        };
        return Pe.group ??= this.defaultTrackGroup, this._addTrack(new Oe(this.tracks.length + 1, this, ee, Pe))
      }
      setMetadataTags(ee) {
        if ((0, fe.l)(ee), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = ee
      }
      _addTrack(ee) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (ee.source._connectedTrack) throw new Error("Source is already used for a track.");
        const Me = this.format.getSupportedTrackCounts(),
          Pe = this.tracks.reduce(((Me, Pe) => Me + (Pe.type === ee.type ? 1 : 0)), 0),
          Be = Me[ee.type].max;
        if (Pe === Be) throw new Error(0 === Be ? `${this.format._name} does not support ${ee.type} tracks.` : `${this.format._name} does not support more than ${Be} ${ee.type} track` + (1 === Be ? "" : "s") + ".");
        const fe = Me.total.max;
        if (this.tracks.length === fe) throw new Error(`${this.format._name} does not support more than ${fe} tracks` + (1 === fe ? "" : "s") + " in total.");
        if (ee.isVideoTrack()) {
          const Me = this.format.getSupportedVideoCodecs();
          if (0 === Me.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(ee.source._codec));
          if (!Me.includes(ee.source._codec)) throw new Error(`Codec '${ee.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${Me.map((ee=>`'${ee}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ee.source._codec))
        } else if (ee.isAudioTrack()) {
          const Me = this.format.getSupportedAudioCodecs();
          if (0 === Me.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(ee.source._codec));
          if (!Me.includes(ee.source._codec)) throw new Error(`Codec '${ee.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Me.map((ee=>`'${ee}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ee.source._codec))
        } else if (ee.isSubtitleTrack()) {
          const Me = this.format.getSupportedSubtitleCodecs();
          if (0 === Me.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(ee.source._codec));
          if (!Me.includes(ee.source._codec)) throw new Error(`Codec '${ee.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Me.map((ee=>`'${ee}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ee.source._codec))
        }
        return this.tracks.push(ee), ee.source._connectedTrack = ee, ee
      }
      hasEnoughTracks() {
        const ee = this.format.getSupportedTrackCounts();
        for (const Pe of ke) {
          if (this.tracks.reduce(((ee, Me) => ee + (Me.type === Pe ? 1 : 0)), 0) < ee[Pe].min) return !1
        }
        const Me = ee.total.min;
        return !(this.tracks.length < Me)
      }
      async start() {
        const ee = this.format.getSupportedTrackCounts();
        for (const Pe of ke) {
          const Me = this.tracks.reduce(((ee, Me) => ee + (Me.type === Pe ? 1 : 0)), 0),
            Be = ee[Pe].min;
          if (Me < Be) throw new Error(Be === ee[Pe].max ? `${this.format._name} requires exactly ${Be} ${Pe} track${1===Be?"":"s"}.` : `${this.format._name} requires at least ${Be} ${Pe} track${1===Be?"":"s"}.`)
        }
        const Me = ee.total.min;
        if (this.tracks.length < Me) throw new Error(Me === ee.total.max ? `${this.format._name} requires exactly ${Me} track` + (1 === Me ? "" : "s") + "." : `${this.format._name} requires at least ${Me} track` + (1 === Me ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (ge.d._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const ee = this._mutex.acquire();
          try {
            await this._muxer.start();
            const ee = this.tracks.map((ee => ee.source._start()));
            await Promise.all(ee)
          } finally {
            (await ee)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const ee = await this._mutex.acquire();
          try {
            const ee = this.tracks.map((ee => ee.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(ee), await Promise.all([...this._unfinalizedTargets].map((ee => ee._close()))), this._unfinalizedTargets.clear()
          } finally {
            ee()
          }
        })() : void("finalized" === this.state && ge.d._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (ge.d._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const ee = await this._mutex.acquire();
          try {
            const ee = this.tracks.map((ee => ee.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(ee), await this._muxer.finalize(), this._rootWriterPromise) {
              const ee = await this._rootWriterPromise;
              ee.finalized || (await ee.flush(), await ee.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (Me) {
            throw this.state = "canceled", Me
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((ee => ee._close().catch((() => {}))))), this._unfinalizedTargets.clear(), ee()
          }
        })()
      }
    }
  },
  42647: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee,
      c: () => fe
    });
    var Be = Pe(42571);
    const fe = new Uint8Array(0);
    class Ee {
      constructor(ee, Me, Pe, Be) {
        let Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Ne = arguments.length > 5 ? arguments[5] : void 0,
          Qe = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = ee, this.type = Me, this.timestamp = Pe, this.duration = Be, this.sequenceNumber = Ee, ee === fe && void 0 === Ne) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === Ne && (Ne = ee.byteLength), !(ee instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== Me && "delta" !== Me) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(Pe)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(Be) || Be < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(Ee)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(Ne) || Ne < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== Qe && ("object" !== typeof Qe || !Qe)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== Qe?.alpha && !(Qe.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== Qe?.alphaByteLength && (!Number.isInteger(Qe.alphaByteLength) || Qe.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = Ne, this.sideData = Qe ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === fe
      }
      get microsecondTimestamp() {
        return Math.trunc(Be.x * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Be.x * this.duration)
      }
      toEncodedVideoChunk() {
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.data,
          type: this.type,
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration
        })
      }
      alphaToEncodedVideoChunk() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: ee,
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration
        })
      }
      toEncodedAudioChunk() {
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");
        if ("undefined" === typeof EncodedAudioChunk) throw new Error("EncodedAudioChunk is not available in this environment.");
        return new EncodedAudioChunk({
          data: this.data,
          type: this.type,
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration
        })
      }
      static fromEncodedChunk(ee, Me) {
        if (!(ee instanceof EncodedVideoChunk || ee instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const Pe = new Uint8Array(ee.byteLength);
        return ee.copyTo(Pe), new Ee(Pe, ee.type, ee.timestamp / 1e6, (ee.duration ?? 0) / 1e6, void 0, void 0, Me)
      }
      clone(ee) {
        if (void 0 !== ee && ("object" !== typeof ee || null === ee)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== ee?.data && !(ee.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== ee?.type && "key" !== ee.type && "delta" !== ee.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== ee?.timestamp && !Number.isFinite(ee.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== ee?.duration && !Number.isFinite(ee.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== ee?.sequenceNumber && !Number.isFinite(ee.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== ee?.sideData && ("object" !== typeof ee.sideData || null === ee.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new Ee(ee?.data ?? this.data, ee?.type ?? this.type, ee?.timestamp ?? this.timestamp, ee?.duration ?? this.duration, ee?.sequenceNumber ?? this.sequenceNumber, this.byteLength, ee?.sideData ?? this.sideData)
      }
    }
  },
  42656: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Je,
      f: () => ie,
      g: () => We,
      h: () => Le,
      k: () => re
    });
    var Be = Pe(42571),
      fe = Pe(42613),
      Ee = function(ee, Me, Pe) {
        if (null !== Me && void 0 !== Me) {
          if ("object" !== typeof Me && "function" !== typeof Me) throw new TypeError("Object expected.");
          var Be, fe;
          if (Pe) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            Be = Me[Symbol.asyncDispose]
          }
          if (void 0 === Be) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            Be = Me[Symbol.dispose], Pe && (fe = Be)
          }
          if ("function" !== typeof Be) throw new TypeError("Object not disposable.");
          fe && (Be = function() {
            try {
              fe.call(this)
            } catch (ee) {
              return Promise.reject(ee)
            }
          }), ee.stack.push({
            value: Me,
            dispose: Be,
            async: Pe
          })
        } else Pe && ee.stack.push({
          async: !0
        });
        return Me
      },
      Ne = function(ee) {
        return function(Me) {
          function Pe(Pe) {
            Me.error = Me.hasError ? new ee(Pe, Me.error, "An error was suppressed during disposal.") : Pe, Me.hasError = !0
          }
          var Be, fe = 0;
          return function ee() {
            for (; Be = Me.stack.pop();) try {
              if (!Be.async && 1 === fe) return fe = 0, Me.stack.push(Be), Promise.resolve().then(ee);
              if (Be.dispose) {
                var Ee = Be.dispose.call(Be.value);
                if (Be.async) return fe |= 2, Promise.resolve(Ee).then(ee, (function(Me) {
                  return Pe(Me), ee()
                }))
              } else fe |= 1
            } catch (Ne) {
              Pe(Ne)
            }
            if (1 === fe) return Me.hasError ? Promise.reject(Me.error) : Promise.resolve();
            if (Me.hasError) throw Me.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(ee, Me, Pe) {
        var Be = new Error(Pe);
        return Be.name = "SuppressedError", Be.error = ee, Be.suppressed = Me, Be
      });
    (0, Be.Ac)();
    let Qe = -1 / 0,
      Fe = -1 / 0,
      ge = null;
    "undefined" !== typeof FinalizationRegistry && (ge = new FinalizationRegistry((ee => {
      const Me = performance.now();
      "video" === ee.type ? (Me - Qe >= 1e3 && (fe.d._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), Qe = Me), "undefined" !== typeof VideoFrame && ee.data instanceof VideoFrame && ee.data.close()) : (Me - Fe >= 1e3 && (fe.d._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), Fe = Me), "undefined" !== typeof AudioData && ee.data instanceof AudioData && ee.data.close())
    })));
    class Ue {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const Ke = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      ke = new Set(Ke);
    class ie {
      get codedWidth() {
        return this.visibleRect.width
      }
      get codedHeight() {
        return this.visibleRect.height
      }
      get displayWidth() {
        return this.rotation % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight
      }
      get displayHeight() {
        return this.rotation % 180 === 0 ? this.squarePixelHeight : this.squarePixelWidth
      }
      get microsecondTimestamp() {
        return Math.trunc(Be.x * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Be.x * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(ee, Me) {
        if (this._closed = !1, ee instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && ee instanceof SharedArrayBuffer || ArrayBuffer.isView(ee)) {
          if (!Me || "object" !== typeof Me) throw new TypeError("init must be an object.");
          if (void 0 === Me.format || !ke.has(Me.format)) throw new TypeError("init.format must be one of: " + Ke.join(", "));
          if (!Number.isInteger(Me.codedWidth) || Me.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(Me.codedHeight) || Me.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== Me.rotation && ![0, 90, 180, 270].includes(Me.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Me.flip && "boolean" !== typeof Me.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Me.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Me.duration && (!Number.isFinite(Me.duration) || Me.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== Me.layout) {
            if (!Array.isArray(Me.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const ee of Me.layout) {
              if (!ee || "object" !== typeof ee || Array.isArray(ee)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(ee.offset) || ee.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(ee.stride) || ee.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== Me.visibleRect && (0, Be.zd)(Me.visibleRect, "init.visibleRect"), void 0 !== Me.displayWidth && (!Number.isInteger(Me.displayWidth) || Me.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== Me.displayHeight && (!Number.isInteger(Me.displayHeight) || Me.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== Me.displayWidth !== (void 0 !== Me.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = Me.format, this.rotation = Me.rotation ?? 0, this.flip = Me.flip ?? !1, this.timestamp = Me.timestamp, this.duration = Me.duration ?? 0;
          const Pe = Me.layout ?? De(Me.format, Me.codedWidth, Me.codedHeight);
          let fe = Me.colorSpace ?? null;
          null === fe && (fe = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
            primaries: "bt709",
            transfer: "iec61966-2-1",
            matrix: "rgb",
            fullRange: !0
          } : {
            primaries: "bt709",
            transfer: "bt709",
            matrix: "bt709",
            fullRange: !1
          }), this.visibleRect = {
            left: Me.visibleRect?.left ?? 0,
            top: Me.visibleRect?.top ?? 0,
            width: Me.visibleRect?.width ?? Me.codedWidth,
            height: Me.visibleRect?.height ?? Me.codedHeight
          }, void 0 !== Me.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? Me.displayWidth : Me.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? Me.displayHeight : Me.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = Me._doNotCopy ? (0, Be.vd)(ee) : (0, Be.vd)(ee).slice(), this._layout = Pe, this.colorSpace = new ue(fe)
        } else if ("undefined" !== typeof VideoFrame && ee instanceof VideoFrame) {
          if (void 0 !== Me?.rotation && ![0, 90, 180, 270].includes(Me.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Me?.flip && "boolean" !== typeof Me.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== Me?.timestamp && !Number.isFinite(Me?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== Me?.duration && (!Number.isFinite(Me.duration) || Me.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== Me?.visibleRect && (0, Be.zd)(Me.visibleRect, "init.visibleRect"), this._data = ee, this._layout = null, this.format = ee.format, this.visibleRect = {
            left: ee.visibleRect?.x ?? 0,
            top: ee.visibleRect?.y ?? 0,
            width: ee.visibleRect?.width ?? ee.codedWidth,
            height: ee.visibleRect?.height ?? ee.codedHeight
          }, this.rotation = Me?.rotation ?? 0, this.flip = Me?.flip ?? !1, this.squarePixelWidth = ee.displayWidth, this.squarePixelHeight = ee.displayHeight, this.timestamp = Me?.timestamp ?? ee.timestamp / 1e6, this.duration = Me?.duration ?? (ee.duration ?? 0) / 1e6, this.colorSpace = new ue(ee.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && ee instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && ee instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && ee instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && ee instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && ee instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && ee instanceof OffscreenCanvas) {
          if (!Me || "object" !== typeof Me) throw new TypeError("init must be an object.");
          if (void 0 !== Me.rotation && ![0, 90, 180, 270].includes(Me.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Me.flip && "boolean" !== typeof Me.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Me.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Me.duration && (!Number.isFinite(Me.duration) || Me.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== Me.visibleRect && (0, Be.zd)(Me.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new ie(new VideoFrame(ee, {
            timestamp: Math.trunc(Me.timestamp * Be.x),
            duration: Math.trunc((Me.duration ?? 0) * Be.x) || void 0,
            visibleRect: Me.visibleRect && {
              x: Me.visibleRect.left,
              y: Me.visibleRect.top,
              width: Me.visibleRect.width,
              height: Me.visibleRect.height
            }
          }), Me);
          let Pe = 0,
            fe = 0;
          if ("naturalWidth" in ee ? (Pe = ee.naturalWidth, fe = ee.naturalHeight) : "videoWidth" in ee ? (Pe = ee.videoWidth, fe = ee.videoHeight) : "width" in ee && (Pe = Number(ee.width), fe = Number(ee.height)), !Pe || !fe) throw new TypeError("Could not determine dimensions.");
          const Ee = Me.visibleRect ?? {
              left: 0,
              top: 0,
              width: Pe,
              height: fe
            },
            Ne = new OffscreenCanvas(Ee.width, Ee.height),
            Qe = Ne.getContext("2d", {
              alpha: (0, Be.Kb)(),
              willReadFrequently: !0
            });
          if (!Qe) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          Qe.drawImage(ee, -Ee.left, -Ee.top), this._data = Ne, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: Ee.width,
            height: Ee.height
          }, this.squarePixelWidth = Ee.width, this.squarePixelHeight = Ee.height, this.rotation = Me.rotation ?? 0, this.flip = Me.flip ?? !1, this.timestamp = Me.timestamp, this.duration = Me.duration ?? 0, this.colorSpace = new ue({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(ee instanceof Ue)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!Me || "object" !== typeof Me) throw new TypeError("init must be an object.");
          if (void 0 !== Me.rotation && ![0, 90, 180, 270].includes(Me.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Me.flip && "boolean" !== typeof Me.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Me.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Me.duration && (!Number.isFinite(Me.duration) || Me.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = ee, ee._referenceCount++, this.format = ee.getFormat(), null !== this.format && !Ke.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: ee.getCodedWidth(),
              height: ee.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = ee.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = ee.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = Me.rotation ?? 0, this.flip = Me.flip ?? !1, this.timestamp = Me.timestamp, this.duration = Me.duration ?? 0, this.colorSpace = ee.getColorSpace()
        }
        this.encodeOptions = Me?.encodeOptions ?? {}, this.pixelAspectRatio = (0, Be.hd)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), ge?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, Be.N)(null !== this._data), this._data instanceof Ue ? new ie(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : Ze(this._data) ? new ie(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, Be.N)(this._layout), new ie(this._data, {
          format: this.format,
          layout: this._layout,
          codedWidth: this.codedWidth,
          codedHeight: this.codedHeight,
          timestamp: this.timestamp,
          duration: this.duration,
          colorSpace: this.colorSpace,
          rotation: this.rotation,
          flip: this.flip,
          visibleRect: this.visibleRect,
          displayWidth: this.displayWidth,
          displayHeight: this.displayHeight,
          encodeOptions: this.encodeOptions,
          _doNotCopy: !0
        })) : new ie(this._data, {
          format: this.format,
          codedWidth: this.codedWidth,
          codedHeight: this.codedHeight,
          timestamp: this.timestamp,
          duration: this.duration,
          colorSpace: this.colorSpace,
          rotation: this.rotation,
          flip: this.flip,
          visibleRect: this.visibleRect,
          displayWidth: this.displayWidth,
          displayHeight: this.displayHeight,
          encodeOptions: this.encodeOptions
        })
      }
      close() {
        this._closed || (ge?.unregister(this), this._data instanceof Ue ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : Ze(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (Ie(ee), this._closed) throw new Error("VideoSample is closed.");
        if (null == (ee.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (Ze(this._data)) return this._data.allocationSize(ee);
        return ve(this, ee).allocationSize
      }
      async copyTo(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, Be.Ab)(ee)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (Ie(Me), this._closed) throw new Error("VideoSample is closed.");
        if (null == (Me.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, Be.N)(null !== this._data), Ze(this._data)) return this._data.copyTo(ee, Me);
        if (Me.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(Me.format)) {
          if (!(this._data instanceof Ue)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const Pe = this.toVideoFrame(),
              Be = await Pe.copyTo(ee, Me);
            return Pe.close(), Be
          } {
            const Pe = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const Be = Ee(Pe, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, Me.colorSpace ?? "srgb"), !1);
              if (!(Be instanceof ie)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(Be.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${Be.format}' instead.`);
              return await Be.copyTo(ee, Me)
            } catch (ke) {
              Pe.error = ke, Pe.hasError = !0
            } finally {
              Ne(Pe)
            }
          }
        }
        const Pe = ve(this, Me);
        (0, Be.N)(this.format);
        const fe = (0, Be.vd)(ee);
        if (fe.byteLength < Pe.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${Pe.allocationSize}, Available: ${fe.byteLength}`);
        const Qe = be(this.format);
        let Fe;
        if (this._data instanceof Ue) {
          let ee = this._data.getDataPlanes();
          if ((0, Be._b)(ee) && (ee = await ee), !Array.isArray(ee) || ee.some((ee => !(ee.data instanceof Uint8Array) || !Number.isInteger(ee.stride) || ee.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          Fe = ee
        } else if (this._data instanceof Uint8Array)(0, Be.N)(this._layout), (0, Be.N)(this._layout.length === Qe.length), Fe = this._layout.map(((ee, Me) => {
          const Pe = Math.ceil(this.codedHeight / Qe[Me].heightDivisor);
          return {
            data: this._data.subarray(ee.offset, ee.offset + ee.stride * Pe),
            stride: ee.stride
          }
        }));
        else {
          const ee = this._data.getContext("2d");
          (0, Be.N)(ee);
          const Me = ee.getImageData(0, 0, this.codedWidth, this.codedHeight);
          Fe = [{
            data: (0, Be.vd)(Me.data),
            stride: 4 * this.codedWidth
          }]
        }
        const ge = [],
          Ke = Qe.length;
        for (let Be = 0; Be < Ke; Be++) {
          const ee = Pe.computedLayouts[Be],
            Me = Fe[Be].stride,
            Ee = Fe[Be].data;
          let Ne = ee.sourceTop * Me;
          Ne += ee.sourceLeftBytes;
          let Qe = ee.destinationOffset;
          const Ue = ee.sourceWidthBytes,
            Ke = {
              offset: Qe,
              stride: ee.destinationStride
            };
          for (let Pe = 0; Pe < ee.sourceHeight; Pe++) {
            if (Ne + Ue > Ee.byteLength) throw new Error("Source buffer OOB read.");
            if (Qe + Ue > fe.byteLength) throw new Error("Destination buffer OOB write.");
            const Pe = Ee.subarray(Ne, Ne + Ue);
            fe.set(Pe, Qe), Ne += Me, Qe += ee.destinationStride
          }
          ge.push(Ke)
        }
        if (void 0 !== Me.format) {
          const ee = this.format.startsWith("RGB") !== Me.format.startsWith("RGB"),
            Be = this.format.includes("X") && Me.format.includes("A");
          if (ee || Be)
            for (let Me = 0; Me < Pe.allocationSize; Me += 4) {
              if (ee) {
                const ee = fe[Me],
                  Pe = fe[Me + 2];
                fe[Me] = Pe, fe[Me + 2] = ee
              }
              Be && (fe[Me + 3] = 255)
            }
        }
        return ge
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, Be.N)(null !== this._data), this._data instanceof Ue) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const ee = this._data.getDataPlanes();
          if ((0, Be._b)(ee)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const Me = ee.reduce(((ee, Me) => ee + Me.data.byteLength), 0),
            Pe = new Uint8Array(Me);
          let fe = 0;
          const Ee = [];
          for (const Be of ee) Pe.set(Be.data, fe), Ee.push(fe), fe += Be.data.byteLength;
          return new VideoFrame(Pe, {
            format: this.format,
            layout: ee.map(((ee, Me) => ({
              offset: Ee[Me],
              stride: ee.stride
            }))),
            codedWidth: this.codedWidth,
            codedHeight: this.codedHeight,
            timestamp: this.microsecondTimestamp,
            duration: this.microsecondDuration,
            colorSpace: this.colorSpace,
            visibleRect: this.visibleRect,
            displayWidth: this.squarePixelWidth,
            displayHeight: this.squarePixelHeight
          })
        }
        return Ze(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, Be.N)(this._layout), new VideoFrame(this._data, {
          format: this.format,
          codedWidth: this.codedWidth,
          codedHeight: this.codedHeight,
          layout: this._layout,
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0,
          colorSpace: this.colorSpace,
          visibleRect: this.visibleRect,
          displayWidth: this.squarePixelWidth,
          displayHeight: this.squarePixelHeight
        })) : new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        })
      }
      draw(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
        let ge = 0,
          Ue = 0,
          Ke = this.displayWidth,
          ke = this.displayHeight,
          ie = 0,
          de = 0,
          me = this.displayWidth,
          Oe = this.displayHeight;
        if (void 0 !== Ee ? (ge = Me, Ue = Pe, Ke = Be, ke = fe, ie = Ee, de = Ne, void 0 !== Qe ? (me = Qe, Oe = Fe) : (me = Ke, Oe = ke)) : (ie = Me, de = Pe, void 0 !== Be && (me = Be, Oe = fe)), !("undefined" !== typeof CanvasRenderingContext2D && ee instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && ee instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(ge)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(Ue)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(Ke) || Ke < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(ke) || ke < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(ie)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(de)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(me) || me < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(Oe) || Oe < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: ge,
          sy: Ue,
          sWidth: Ke,
          sHeight: ke
        } = this._unmapSourceRegion(ge, Ue, Ke, ke, this.rotation, this.flip));
        const Re = this.toCanvasImageSource();
        ee.save();
        const ue = ie + me / 2,
          Ze = de + Oe / 2;
        ee.translate(ue, Ze), this.flip && ee.scale(-1, 1), ee.rotate(this.rotation * Math.PI / 180);
        const Se = this.rotation % 180 === 0 ? 1 : me / Oe;
        ee.scale(1 / Se, Se), ee.drawImage(Re, ge, Ue, Ke, ke, -me / 2, -Oe / 2, me, Oe), ee.restore()
      }
      drawWithFit(ee, Me) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && ee instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && ee instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Me || "object" !== typeof Me) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(Me.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== Me.rotation && ![0, 90, 180, 270].includes(Me.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== Me.flip && "boolean" !== typeof Me.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== Me.crop && re(Me.crop, "options.");
        const Pe = ee.canvas.width,
          Be = ee.canvas.height,
          fe = Me.rotation ?? this.rotation,
          Ee = Me.flip ?? this.flip,
          [Ne, Qe] = fe % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Fe, ge, Ue, Ke, ke = Me.crop;
        ke && (ke = Se(ke, Ne, Qe));
        const {
          sx: ie,
          sy: de,
          sWidth: me,
          sHeight: Oe
        } = this._unmapSourceRegion(Me.crop?.left ?? 0, Me.crop?.top ?? 0, Me.crop?.width ?? Ne, Me.crop?.height ?? Qe, fe, Ee);
        if ("fill" === Me.fit) Fe = 0, ge = 0, Ue = Pe, Ke = Be;
        else {
          const [ee, fe] = Me.crop ? [Me.crop.width, Me.crop.height] : [Ne, Qe], Ee = "contain" === Me.fit ? Math.min(Pe / ee, Be / fe) : Math.max(Pe / ee, Be / fe);
          Ue = ee * Ee, Ke = fe * Ee, Fe = (Pe - Ue) / 2, ge = (Be - Ke) / 2
        }
        ee.save();
        const Re = fe % 180 === 0 ? 1 : Ue / Ke;
        ee.translate(Pe / 2, Be / 2), Ee && ee.scale(-1, 1), ee.rotate(fe * Math.PI / 180), ee.scale(1 / Re, Re), ee.translate(-Pe / 2, -Be / 2), ee.drawImage(this.toCanvasImageSource(), ie, de, me, Oe, Fe, ge, Ue, Ke), ee.restore()
      }
      _unmapSourceRegion(ee, Me, Pe, Be, fe, Ee) {
        if (Ee) {
          ee = (fe % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - ee - Pe
        }
        return 90 === fe ? [ee, Me, Pe, Be] = [Me, this.squarePixelHeight - ee - Pe, Be, Pe] : 180 === fe ? [ee, Me] = [this.squarePixelWidth - ee - Pe, this.squarePixelHeight - Me - Be] : 270 === fe && ([ee, Me, Pe, Be] = [this.squarePixelWidth - Me - Be, ee, Be, Pe]), {
          sx: ee,
          sy: Me,
          sWidth: Pe,
          sHeight: Be
        }
      }
      _drawWithFitAndMipmapping(ee, Me, Pe) {
        const Be = ee.width,
          fe = ee.height,
          [Ee, Ne] = Pe.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          Qe = Pe.crop ? Pe.crop.width : Ee,
          Fe = Pe.crop ? Pe.crop.height : Ne;
        let ge = 0;
        2 * Be < Qe && 2 * fe < Fe && (ge = Math.floor(Math.log2(Math.min(Qe / Be, Fe / fe))));
        const Ue = Be * 2 ** ge,
          Ke = fe * 2 ** ge,
          {
            canvas: ke,
            context: ie,
            isNew: de
          } = ge > 0 ? Re(Ue, Ke) : {
            canvas: ee,
            context: Me,
            isNew: Pe.targetIsFresh
          };
        ie.imageSmoothingQuality = "high", Pe.fillBlack ? (ie.fillStyle = "black", ie.fillRect(0, 0, Ue, Ke)) : de || ie.clearRect(0, 0, Ue, Ke), this.drawWithFit(ie, {
          fit: Pe.fit,
          rotation: Pe.rotation,
          flip: Pe.flip,
          crop: Pe.crop
        }), ie.globalCompositeOperation = "copy";
        for (let me = ge; me > 1; me--) {
          const ee = Be * 2 ** me,
            Me = fe * 2 ** me;
          ie.drawImage(ke, 0, 0, ee, Me, 0, 0, ee / 2, Me / 2)
        }
        ie.globalCompositeOperation = "source-over", ge > 0 && (Me.imageSmoothingQuality = "high", Me.globalCompositeOperation = "copy", Me.drawImage(ke, 0, 0, 2 * Be, 2 * fe, 0, 0, Be, fe), Me.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, Be.N)(null !== this._data), this._data instanceof Ue || this._data instanceof Uint8Array) {
          const ee = this.toVideoFrame();
          return queueMicrotask((() => ee.close())), ee
        }
        return this._data
      }
      async transform(ee) {
        if (!ee || "object" !== typeof ee) throw new TypeError("options must be an object.");
        if (void 0 !== ee.width && (!Number.isInteger(ee.width) || ee.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== ee.height && (!Number.isInteger(ee.height) || ee.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== ee.roundDimensionsTo && (!Number.isInteger(ee.roundDimensionsTo) || ee.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== ee.fit && !["fill", "contain", "cover"].includes(ee.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== ee.width && void 0 !== ee.height && void 0 === ee.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== ee.rotate && ![0, 90, 180, 270].includes(ee.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== ee.flip && "boolean" !== typeof ee.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== ee.crop && re(ee.crop, "options."), void 0 !== ee.alpha && !["keep", "discard"].includes(ee.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: Me,
          flip: Pe
        } = (0, Be.ib)(this.rotation, this.flip, ee.rotate ?? 0, ee.flip ?? !1), [fe, Ee] = Me % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Ne = ee.crop;
        Ne && (Ne = Se(Ne, fe, Ee));
        const Qe = Ne ? Ne.width : fe,
          Fe = Ne ? Ne.height : Ee,
          ge = Qe / Fe;
        let Ue, Ke;
        void 0 !== ee.width && void 0 === ee.height ? (Ue = ee.width, Ke = Ue / ge) : void 0 === ee.width && void 0 !== ee.height ? (Ke = ee.height, Ue = Ke * ge) : void 0 !== ee.width && void 0 !== ee.height ? (Ue = ee.width, Ke = ee.height) : (Ue = Qe, Ke = Fe), Ue = (0, Be.Yc)(Ue, ee.roundDimensionsTo ?? 1), Ke = (0, Be.Yc)(Ke, ee.roundDimensionsTo ?? 1);
        const ke = {
          width: Ue,
          height: Ke,
          fit: ee.fit ?? "fill",
          rotation: Me,
          flip: Pe,
          crop: Ne ?? {
            left: 0,
            top: 0,
            width: fe,
            height: Ee
          },
          alpha: ee.alpha ?? "keep"
        };
        for (const ie of de) {
          let ee = ie(this, ke);
          if ((0, Be._b)(ee) && (ee = await ee), null !== ee) return ee
        }
        const {
          canvas: me,
          context: Oe,
          isNew: ue
        } = Re(ke.width, ke.height);
        return this._drawWithFitAndMipmapping(me, Oe, {
          fit: ke.fit,
          rotation: ke.rotation,
          flip: ke.flip,
          crop: ke.crop,
          targetIsFresh: ue,
          fillBlack: "discard" === ke.alpha
        }), new ie(me, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(ee) {
        if (![0, 90, 180, 270].includes(ee)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = ee
      }
      setFlip(ee) {
        if ("boolean" !== typeof ee) throw new TypeError("newFlip must be a boolean.");
        this.flip = ee
      }
      setTimestamp(ee) {
        if (!Number.isFinite(ee)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = ee
      }
      setDuration(ee) {
        if (!Number.isFinite(ee) || ee < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = ee
      }
      setEncodeOptions(ee) {
        if (!ee || "object" !== typeof ee) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = ee
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const de = [],
      me = [];
    let Oe = 0;
    const Re = (ee, Me) => {
      for (const Be of me)
        if (Be.canvas.width === ee && Be.canvas.height === Me) return Be.age = Oe++, {
          canvas: Be.canvas,
          context: Be.context,
          isNew: !1
        };
      let Pe;
      if ("undefined" !== typeof OffscreenCanvas) Pe = new OffscreenCanvas(ee, Me);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        Pe = document.createElement("canvas"), Pe.width = ee, Pe.height = Me
      }
      const fe = Pe.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!fe) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return me.length >= 3 && me.splice((0, Be.H)(me, (ee => ee.age)), 1), me.push({
        canvas: Pe,
        context: fe,
        age: Oe++
      }), {
        canvas: Pe,
        context: fe,
        isNew: !0
      }
    };
    class ue {
      constructor(ee) {
        if (void 0 !== ee) {
          if (!ee || "object" !== typeof ee) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const Me = Object.keys(Be.g);
          if (null != ee.primaries && !Me.includes(ee.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${Me.join(", ")}.`);
          const Pe = Object.keys(Be.z);
          if (null != ee.transfer && !Pe.includes(ee.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${Pe.join(", ")}.`);
          const fe = Object.keys(Be.s);
          if (null != ee.matrix && !fe.includes(ee.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${fe.join(", ")}.`);
          if (null != ee.fullRange && "boolean" !== typeof ee.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = ee?.primaries ?? null, this.transfer = ee?.transfer ?? null, this.matrix = ee?.matrix ?? null, this.fullRange = ee?.fullRange ?? null
      }
      toJSON() {
        return {
          primaries: this.primaries,
          transfer: this.transfer,
          matrix: this.matrix,
          fullRange: this.fullRange
        }
      }
    }
    const Ze = ee => "undefined" !== typeof VideoFrame && ee instanceof VideoFrame,
      Se = (ee, Me, Pe) => {
        const fe = Math.min(ee.left, Me),
          Ee = Math.min(ee.top, Pe),
          Ne = Math.min(ee.width, Me - fe),
          Qe = Math.min(ee.height, Pe - Ee);
        return (0, Be.N)(Ne >= 0), (0, Be.N)(Qe >= 0), {
          left: fe,
          top: Ee,
          width: Ne,
          height: Qe
        }
      },
      re = (ee, Me) => {
        if (!ee || "object" !== typeof ee) throw new TypeError(Me + "crop, when provided, must be an object.");
        if (!Number.isInteger(ee.left) || ee.left < 0) throw new TypeError(Me + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(ee.top) || ee.top < 0) throw new TypeError(Me + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(ee.width) || ee.width < 0) throw new TypeError(Me + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(ee.height) || ee.height < 0) throw new TypeError(Me + "crop.height must be a non-negative integer.")
      },
      Ie = ee => {
        if (!ee || "object" !== typeof ee) throw new TypeError("options must be an object.");
        if (void 0 !== ee.colorSpace && !["display-p3", "srgb"].includes(ee.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== ee.format && "string" !== typeof ee.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== ee.layout) {
          if (!Array.isArray(ee.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const Me of ee.layout) {
            if (!Me || "object" !== typeof Me) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(Me.offset) || Me.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(Me.stride) || Me.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== ee.rect) {
          if (!ee.rect || "object" !== typeof ee.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== ee.rect.x && (!Number.isInteger(ee.rect.x) || ee.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== ee.rect.y && (!Number.isInteger(ee.rect.y) || ee.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== ee.rect.width && (!Number.isInteger(ee.rect.width) || ee.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== ee.rect.height && (!Number.isInteger(ee.rect.height) || ee.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      De = (ee, Me, Pe) => {
        const Be = be(ee),
          fe = [];
        let Ee = 0;
        for (const Ne of Be) {
          const ee = Math.ceil(Me / Ne.widthDivisor),
            Be = Math.ceil(Pe / Ne.heightDivisor),
            Qe = ee * Ne.sampleBytes,
            Fe = Qe * Be;
          fe.push({
            offset: Ee,
            stride: Qe
          }), Ee += Fe
        }
        return fe
      },
      be = ee => {
        const Me = (ee, Me, Pe, Be, fe) => {
          const Ee = [{
            sampleBytes: ee,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: Me,
            widthDivisor: Pe,
            heightDivisor: Be
          }, {
            sampleBytes: Me,
            widthDivisor: Pe,
            heightDivisor: Be
          }];
          return fe && Ee.push({
            sampleBytes: ee,
            widthDivisor: 1,
            heightDivisor: 1
          }), Ee
        };
        switch (ee) {
          case "I420":
            return Me(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return Me(2, 2, 2, 2, !1);
          case "I420A":
            return Me(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return Me(2, 2, 2, 2, !0);
          case "I422":
            return Me(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return Me(2, 2, 2, 1, !1);
          case "I422A":
            return Me(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return Me(2, 2, 2, 1, !0);
          case "I444":
            return Me(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return Me(2, 2, 1, 1, !1);
          case "I444A":
            return Me(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return Me(2, 2, 1, 1, !0);
          case "NV12":
            return [{
              sampleBytes: 1,
              widthDivisor: 1,
              heightDivisor: 1
            }, {
              sampleBytes: 2,
              widthDivisor: 2,
              heightDivisor: 2
            }];
          case "RGBA":
          case "RGBX":
          case "BGRA":
          case "BGRX":
            return [{
              sampleBytes: 4,
              widthDivisor: 1,
              heightDivisor: 1
            }];
          default:
            (0, Be.J)(ee), (0, Be.N)(!1)
        }
      },
      ve = (ee, Me) => {
        const Pe = {
            left: 0,
            top: 0,
            width: ee.codedWidth,
            height: ee.codedHeight
          },
          Be = Me.rect,
          fe = ne(Pe, Be, ee.codedWidth, ee.codedHeight, ee.format),
          Ee = Me.layout;
        let Ne;
        if (Me.format && Me.format !== ee.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(Me.format)) throw new Error("NotSupportedError: Invalid destination format.");
          Ne = Me.format
        } else Ne = ee.format;
        return ae(fe, Ne, Ee)
      },
      ne = (ee, Me, Pe, Be, fe) => {
        const Ee = {
          ...ee
        };
        if (void 0 !== Me) {
          if (0 === Me.width || 0 === Me.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((Me.x || 0) + (Me.width || 0) > Pe) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((Me.y || 0) + (Me.height || 0) > Be) throw new TypeError("visibleRect exceeds codedHeight.");
          Ee.x = Me.x || 0, Ee.y = Me.y || 0, Ee.width = Me.width || 0, Ee.height = Me.height || 0
        }
        if (!Ae(fe, Ee)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return Ee
      },
      Ae = (ee, Me) => {
        if (null === ee) return !0;
        const Pe = be(ee);
        for (let Be = 0; Be < Pe.length; Be++) {
          const ee = Pe[Be],
            fe = ee.widthDivisor,
            Ee = ee.heightDivisor;
          if ((Me.x || 0) % fe !== 0) return !1;
          if ((Me.y || 0) % Ee !== 0) return !1
        }
        return !0
      },
      ae = (ee, Me, Pe) => {
        const Be = be(Me),
          fe = Be.length;
        if (void 0 !== Pe && Pe.length !== fe) throw new TypeError(`Layout must have ${fe} planes.`);
        let Ee = 0;
        const Ne = [],
          Qe = [];
        for (let Fe = 0; Fe < fe; Fe++) {
          const Me = Be[Fe],
            fe = Me.sampleBytes,
            ge = Me.widthDivisor,
            Ue = Me.heightDivisor,
            Ke = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (Ke.sourceTop = Math.ceil(Math.trunc(ee.y || 0) / Ue), Ke.sourceHeight = Math.ceil(Math.trunc(ee.height || 0) / Ue), Ke.sourceLeftBytes = Math.floor(Math.trunc(ee.x || 0) / ge) * fe, Ke.sourceWidthBytes = Math.floor(Math.trunc(ee.width || 0) / ge) * fe, void 0 !== Pe) {
            const ee = Pe[Fe];
            if (ee.stride < Ke.sourceWidthBytes) throw new TypeError(`Stride for plane ${Fe} is too small.`);
            Ke.destinationOffset = ee.offset, Ke.destinationStride = ee.stride
          } else Ke.destinationOffset = Ee, Ke.destinationStride = Ke.sourceWidthBytes;
          const ke = Ke.destinationStride * Ke.sourceHeight + Ke.destinationOffset;
          if (ke > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          Qe.push(ke), Ee = Math.max(Ee, ke);
          for (let ee = 0; ee < Fe; ee++) {
            const Me = Ne[ee];
            if (!(Qe[Fe] <= Me.destinationOffset || Qe[ee] <= Ke.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          Ne.push(Ke)
        }
        return {
          allocationSize: Ee,
          computedLayouts: Ne
        }
      },
      oe = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class we {
      constructor() {
        this._referenceCount = 0
      }
    }
    class Je {
      get microsecondTimestamp() {
        return Math.trunc(Be.x * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Be.x * this.duration)
      }
      constructor(ee) {
        if (this._closed = !1, ye(ee)) {
          if (null === ee.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = ee, this.format = ee.format, this.sampleRate = ee.sampleRate, this.numberOfFrames = ee.numberOfFrames, this.numberOfChannels = ee.numberOfChannels, this.timestamp = ee.timestamp / 1e6, this.duration = ee.numberOfFrames / ee.sampleRate
        } else if (ee instanceof we) {
          if (this._data = ee, ee._referenceCount++, this.format = ee.getFormat(), !oe.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = ee.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = ee.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = ee.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = ee.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!ee || "object" !== typeof ee) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!oe.has(ee.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(ee.sampleRate) || ee.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(ee.numberOfChannels) || 0 === ee.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(ee?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const Me = ee.data.byteLength / (Xe(ee.format) * ee.numberOfChannels);
          if (!Number.isInteger(Me)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let Pe;
          if (this.format = ee.format, this.sampleRate = ee.sampleRate, this.numberOfFrames = Me, this.numberOfChannels = ee.numberOfChannels, this.timestamp = ee.timestamp, this.duration = Me / ee.sampleRate, ee.data instanceof ArrayBuffer) Pe = new Uint8Array(ee.data);
          else {
            if (!ArrayBuffer.isView(ee.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            Pe = new Uint8Array(ee.data.buffer, ee.data.byteOffset, ee.data.byteLength)
          }
          const Be = this.numberOfFrames * this.numberOfChannels * Xe(this.format);
          if (Pe.byteLength < Be) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = Pe
        }
        ge?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(ee) {
        if (!ee || "object" !== typeof ee) throw new TypeError("options must be an object.");
        if (!Number.isInteger(ee.planeIndex) || ee.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== ee.format && !oe.has(ee.format)) throw new TypeError("Invalid format.");
        if (void 0 !== ee.frameOffset && (!Number.isInteger(ee.frameOffset) || ee.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== ee.frameCount && (!Number.isInteger(ee.frameCount) || ee.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const Me = ee.format ?? this.format,
          Pe = ee.frameOffset ?? 0;
        if (Pe >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const Be = void 0 !== ee.frameCount ? ee.frameCount : this.numberOfFrames - Pe;
        if (Be > this.numberOfFrames - Pe) throw new RangeError("frameCount out of range");
        const fe = Xe(Me),
          Ee = le(Me);
        if (Ee && ee.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!Ee && 0 !== ee.planeIndex) throw new RangeError("planeIndex out of range");
        return (Ee ? Be : Be * this.numberOfChannels) * fe
      }
      copyTo(ee, Me) {
        if (!(0, Be.Ab)(ee)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!Me || "object" !== typeof Me) throw new TypeError("options must be an object.");
        if (!Number.isInteger(Me.planeIndex) || Me.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== Me.format && !oe.has(Me.format)) throw new TypeError("Invalid format.");
        if (void 0 !== Me.frameOffset && (!Number.isInteger(Me.frameOffset) || Me.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== Me.frameCount && (!Number.isInteger(Me.frameCount) || Me.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: Pe,
          frameCount: fe,
          frameOffset: Ee
        } = Me;
        let {
          planeIndex: Ne
        } = Me, Qe = this.format;
        const Fe = Pe ?? this.format;
        if (!Fe) throw new Error("Destination format not determined");
        const ge = this.numberOfFrames,
          Ue = this.numberOfChannels,
          Ke = Ee ?? 0;
        if (Ke >= ge) throw new RangeError("frameOffset out of range");
        const ke = void 0 !== fe ? fe : ge - Ke;
        if (ke > ge - Ke) throw new RangeError("frameCount out of range");
        const ie = Xe(Fe),
          de = le(Fe);
        if (de && Ne >= Ue) throw new RangeError("planeIndex out of range");
        if (!de && 0 !== Ne) throw new RangeError("planeIndex out of range");
        const me = (de ? ke : ke * Ue) * ie;
        if (ee.byteLength < me) throw new RangeError("Destination buffer is too small");
        const Oe = (0, Be.ud)(ee),
          Re = Ve(Fe);
        if (ye(this._data)) {
          if ((0, Be.dc)() && Ue > 2 && Fe !== Qe) return void Ce(this._data, Oe, Qe, Fe, Ue, Ne, Ke, ke);
          try {
            return void this._data.copyTo(ee, {
              planeIndex: Ne,
              frameOffset: Ke,
              frameCount: ke,
              format: Fe
            })
          } catch (De) {
            if ("f32-planar" === Fe) throw De;
            Qe = "f32-planar"
          }
        }
        const ue = Ge(Qe),
          Ze = Xe(Qe),
          Se = le(Qe);
        let re;
        if (this._data instanceof we) {
          const ee = ee => {
            const Me = this._data.getDataPlane(ee);
            if (!(Me instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const Pe = ge * Ze * (Se ? 1 : Ue);
            if (Me.byteLength !== Pe) throw new TypeError(`Data plane ${ee} has invalid size. Expected exactly ${Pe} bytes, got ${Me.byteLength} bytes.`);
            return Me
          };
          if (Se)
            if (de) re = ee(Ne), Ne = 0;
            else {
              re = new Uint8Array(ge * Ze * Ue);
              for (let Me = 0; Me < Ue; Me++) {
                const Pe = ee(Me);
                re.set(Pe, Me * ge * Ze)
              }
            }
          else re = ee(0)
        } else if (this._data instanceof Uint8Array) re = this._data;
        else if ((0, Be.N)("f32-planar" === Qe), de) re = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: Ne
        })), this._data.copyTo(re, {
          format: "f32-planar",
          planeIndex: Ne
        }), Ne = 0;
        else {
          re = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * Ue);
          for (let ee = 0; ee < Ue; ee++) this._data.copyTo(re.subarray(ee * ge * Ze, (ee + 1) * ge * Ze), {
            format: "f32-planar",
            planeIndex: ee
          })
        }
        const Ie = (0, Be.ud)(re);
        for (let Be = 0; Be < ke; Be++)
          if (de) {
            let ee;
            ee = Se ? (Ne * ge + (Be + Ke)) * Ze : ((Be + Ke) * Ue + Ne) * Ze;
            Re(Oe, Be * ie, ue(Ie, ee))
          } else
            for (let ee = 0; ee < Ue; ee++) {
              let Me;
              Me = Se ? (ee * ge + (Be + Ke)) * Ze : ((Be + Ke) * Ue + ee) * Ze;
              Re(Oe, (Be * Ue + ee) * ie, ue(Ie, Me))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof we) {
          const ee = new Je(this._data);
          return ee.setTimestamp(this.timestamp), ee
        }
        if (ye(this._data)) {
          const ee = new Je(this._data.clone());
          return ee.setTimestamp(this.timestamp), ee
        }
        return new Je({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(ee) || ee < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(Me) || Me < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (ee > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (Me > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (Me < ee) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const Pe = Me - ee,
          Be = Xe(this.format);
        let fe;
        if (le(this.format)) {
          const Me = Pe * Be;
          if (fe = new Uint8Array(Me * this.numberOfChannels), Pe > 0)
            for (let Be = 0; Be < this.numberOfChannels; Be++) this.copyTo(fe.subarray(Be * Me, (Be + 1) * Me), {
              planeIndex: Be,
              format: this.format,
              frameOffset: ee,
              frameCount: Pe
            })
        } else fe = new Uint8Array(Pe * this.numberOfChannels * Be), Pe > 0 && this.copyTo(fe, {
          planeIndex: 0,
          format: this.format,
          frameOffset: ee,
          frameCount: Pe
        });
        return new Je({
          data: fe,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + ee / this.sampleRate
        })
      }
      close() {
        this._closed || (ge?.unregister(this), this._data instanceof we ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : ye(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof we ? this._createAudioDataFromData() : ye(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (le(this.format)) {
          const ee = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            Me = new ArrayBuffer(ee * this.numberOfChannels);
          for (let Pe = 0; Pe < this.numberOfChannels; Pe++) this.copyTo(new Uint8Array(Me, Pe * ee, ee), {
            planeIndex: Pe,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: Me
          })
        } {
          const ee = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(ee, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: ee
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const ee = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          Me = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let Pe = 0; Pe < this.numberOfChannels; Pe++) this.copyTo(Me, {
          planeIndex: Pe,
          format: "f32-planar"
        }), ee.copyToChannel(Me, Pe);
        return ee
      }
      setTimestamp(ee) {
        if (!Number.isFinite(ee)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = ee
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(ee, Me) {
        if (!(ee instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const Pe = ee.numberOfChannels,
          Be = ee.sampleRate,
          fe = ee.length,
          Ee = Math.floor(24e4 / Pe);
        let Ne = 0,
          Qe = fe;
        for (; Qe > 0;) {
          const fe = Math.min(Ee, Qe),
            Fe = new Float32Array(Pe * fe);
          for (let Me = 0; Me < Pe; Me++) ee.copyFromChannel(Fe.subarray(Me * fe, (Me + 1) * fe), Me, Ne);
          yield new Je({
            format: "f32-planar",
            sampleRate: Be,
            numberOfFrames: fe,
            numberOfChannels: Pe,
            timestamp: Me + Ne / Be,
            data: Fe
          }), Ne += fe, Qe -= fe
        }
      }
      static fromAudioBuffer(ee, Me) {
        if (!(ee instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const Pe = ee.numberOfChannels,
          Be = ee.sampleRate,
          fe = ee.length,
          Ee = Math.floor(24e4 / Pe);
        let Ne = 0,
          Qe = fe;
        const Fe = [];
        for (; Qe > 0;) {
          const fe = Math.min(Ee, Qe),
            ge = new Float32Array(Pe * fe);
          for (let Me = 0; Me < Pe; Me++) ee.copyFromChannel(ge.subarray(Me * fe, (Me + 1) * fe), Me, Ne);
          const Ue = new Je({
            format: "f32-planar",
            sampleRate: Be,
            numberOfFrames: fe,
            numberOfChannels: Pe,
            timestamp: Me + Ne / Be,
            data: ge
          });
          Fe.push(Ue), Ne += fe, Qe -= fe
        }
        return Fe
      }
    }
    const Xe = ee => {
        switch (ee) {
          case "u8":
          case "u8-planar":
            return 1;
          case "s16":
          case "s16-planar":
            return 2;
          case "s32":
          case "s32-planar":
          case "f32":
          case "f32-planar":
            return 4;
          default:
            throw new Error("Unknown AudioSampleFormat")
        }
      },
      le = ee => {
        switch (ee) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      Ge = ee => {
        switch (ee) {
          case "u8":
          case "u8-planar":
            return (ee, Me) => (ee.getUint8(Me) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (ee, Me) => ee.getInt16(Me, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (ee, Me) => ee.getInt32(Me, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (ee, Me) => ee.getFloat32(Me, !0)
        }
      },
      Ve = ee => {
        switch (ee) {
          case "u8":
          case "u8-planar":
            return (ee, Me, Pe) => ee.setUint8(Me, (0, Be.Z)(Math.round(128 * Pe) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (ee, Me, Pe) => ee.setInt16(Me, (0, Be.Z)(Math.round(32768 * Pe), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (ee, Me, Pe) => ee.setInt32(Me, (0, Be.Z)(Math.round(2147483648 * Pe), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (ee, Me, Pe) => ee.setFloat32(Me, Pe, !0)
        }
      },
      ye = ee => "undefined" !== typeof AudioData && ee instanceof AudioData,
      Le = ee => {
        switch (ee) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return ee
        }
      },
      Ce = (ee, Me, Pe, fe, Ee, Ne, Qe, Fe) => {
        const ge = Ge(Pe),
          Ue = Ve(fe),
          Ke = Xe(Pe),
          ke = Xe(fe),
          ie = le(Pe);
        if (le(fe))
          if (ie) {
            const fe = new ArrayBuffer(Fe * Ke),
              Ee = (0, Be.ud)(fe);
            ee.copyTo(fe, {
              planeIndex: Ne,
              frameOffset: Qe,
              frameCount: Fe,
              format: Pe
            });
            for (let ee = 0; ee < Fe; ee++) {
              Ue(Me, ee * ke, ge(Ee, ee * Ke))
            }
          } else {
            const fe = new ArrayBuffer(Fe * Ee * Ke),
              ie = (0, Be.ud)(fe);
            ee.copyTo(fe, {
              planeIndex: 0,
              frameOffset: Qe,
              frameCount: Fe,
              format: Pe
            });
            for (let ee = 0; ee < Fe; ee++) {
              Ue(Me, ee * ke, ge(ie, (ee * Ee + Ne) * Ke))
            }
          }
        else if (ie) {
          const fe = new ArrayBuffer(Fe * Ke),
            Ne = (0, Be.ud)(fe);
          for (let Be = 0; Be < Ee; Be++) {
            ee.copyTo(fe, {
              planeIndex: Be,
              frameOffset: Qe,
              frameCount: Fe,
              format: Pe
            });
            for (let ee = 0; ee < Fe; ee++) {
              Ue(Me, (ee * Ee + Be) * ke, ge(Ne, ee * Ke))
            }
          }
        } else {
          const fe = new ArrayBuffer(Fe * Ee * Ke),
            Ne = (0, Be.ud)(fe);
          ee.copyTo(fe, {
            planeIndex: 0,
            frameOffset: Qe,
            frameCount: Fe,
            format: Pe
          });
          for (let ee = 0; ee < Fe; ee++)
            for (let Pe = 0; Pe < Ee; Pe++) {
              const Be = ee * Ee + Pe;
              Ue(Me, Be * ke, ge(Ne, Be * Ke))
            }
        }
      },
      We = (ee, Me) => {
        const Pe = ee.allocationSize({
            format: Me,
            planeIndex: 0
          }),
          Be = new ArrayBuffer(Pe);
        return ee.copyTo(Be, {
          format: Me,
          planeIndex: 0
        }), new Je({
          data: Be,
          format: Me,
          numberOfChannels: ee.numberOfChannels,
          sampleRate: ee.sampleRate,
          timestamp: ee.timestamp,
          duration: ee.duration
        })
      }
  },
  42620: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ne,
      g: () => ge,
      j: () => Ee,
      k: () => Fe
    });
    const Be = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      fe = /^WEBVTT(.|\n)*?\n{2}/,
      Ee = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class Ne {
      constructor(ee) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = ee
      }
      parse(ee) {
        let Me;
        if (ee = ee.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), Be.lastIndex = 0, !this.preambleText) {
          if (!fe.test(ee)) throw new Error("WebVTT preamble incorrect.");
          Me = Be.exec(ee);
          const Pe = ee.slice(0, Me?.index ?? ee.length).trimEnd();
          if (!Pe) throw new Error("No WebVTT preamble provided.");
          this.preambleText = Pe, Me && (ee = ee.slice(Me.index), Be.lastIndex = 0)
        }
        for (; Me = Be.exec(ee);) {
          const Pe = ee.slice(0, Me.index),
            fe = Me[1],
            Ee = Me.index + Me[0].length,
            Ne = ee.indexOf("\n", Ee) + 1,
            Qe = ee.slice(Ee, Ne).trim();
          let ge = ee.indexOf("\n\n", Ee); - 1 === ge && (ge = ee.length);
          const Ue = Fe(Me[2]),
            Ke = Fe(Me[3]) - Ue,
            ke = ee.slice(Ne, ge).trim();
          ee = ee.slice(ge).trimStart(), Be.lastIndex = 0;
          const ie = {
              timestamp: Ue / 1e3,
              duration: Ke / 1e3,
              text: ke,
              identifier: fe,
              settings: Qe,
              notes: Pe
            },
            de = {};
          this.preambleEmitted || (de.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(ie, de)
        }
      }
    }
    const Qe = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      Fe = ee => {
        const Me = Qe.exec(ee);
        if (!Me) throw new Error("Expected match.");
        return 36e5 * Number(Me[1] || "0") + 6e4 * Number(Me[2]) + 1e3 * Number(Me[3]) + Number(Me[4])
      },
      ge = ee => {
        const Me = Math.floor(ee / 36e5),
          Pe = Math.floor(ee % 36e5 / 6e4),
          Be = Math.floor(ee % 6e4 / 1e3),
          fe = ee % 1e3;
        return Me.toString().padStart(2, "0") + ":" + Pe.toString().padStart(2, "0") + ":" + Be.toString().padStart(2, "0") + "." + fe.toString().padStart(3, "0")
      }
  },
  42631: (ee, Me, Pe) => {
    var Be;
    Pe.d(Me, {
      d: () => ge,
      h: () => Ue,
      i: () => ke,
      j: () => Ne
    });
    var fe = Pe(42639),
      Ee = Pe(42571);
    "undefined" !== typeof(Be || (Be = Pe.t(fe, 2))) && (Be || (Be = Pe.t(fe, 2)));
    class Ne extends Ee.m {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(ee) {
        !1 !== this._monotonicity && (this._monotonicity = ee)
      }
      _dispatchWrite(ee, Me) {
        this.onwrite?.(ee, Me), this._emit("write", {
          start: ee,
          end: Me
        })
      }
      slice(ee) {
        if (!Number.isInteger(ee) || ee < 0) throw new TypeError("offset must be a non-negative integer.");
        return new Ke(this, ee)
      }
    }
    const Qe = 65536,
      Fe = 2 ** 32;
    class ge extends Ne {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !ee || "object" !== typeof ee) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== ee.onFinalize && "function" !== typeof ee.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = ee, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(Qe, {
            maxByteLength: Fe
          })
        } catch {
          this._buffer = new ArrayBuffer(Qe), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(Qe);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(ee) {
        let Me = this._buffer.byteLength;
        for (; Me < ee;) Me *= 2;
        if (Me !== this._buffer.byteLength) {
          if (Me > Fe) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(Me);
          else {
            const ee = new ArrayBuffer(Me),
              Pe = new Uint8Array(ee);
            Pe.set(this._bytes, 0), this._buffer = ee, this._bytes = Pe
          }
        }
      }
      _start() {}
      _write(ee, Me) {
        this._ensureSize(Me + ee.byteLength), this._bytes.set(ee, Me), this._maxPos = Math.max(this._maxPos, Me + ee.byteLength), this._dispatchWrite(Me, Me + ee.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(ee, Me) {
        return this._bytes.slice(ee, Me)
      }
    }
    class Ue extends Ne {
      _start() {}
      _write(ee, Me) {
        this._dispatchWrite(Me, Me + ee.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class Ke extends Ne {
      constructor(ee, Me) {
        super(), this._baseTarget = ee, this._offset = Me
      }
      _start() {}
      _write(ee, Me) {
        this._baseTarget._write(ee, this._offset + Me), this._dispatchWrite(Me, Me + ee.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(ee) {
        super._setMonotonicity(ee), this._baseTarget._setMonotonicity(ee)
      }
    }
    class ke {
      constructor(ee, Me) {
        if (this.rootPath = ee, this.getTarget = Me, "string" !== typeof ee) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof Me) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  42618: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Be
    });
    const Be = "Mediabunny v1.61.3"
  },
  42629: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe
    });
    var Be = Pe(42571);
    class fe {
      constructor(ee, Me) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, ee._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = ee, ee._setMonotonicity(Me), ee._writerAcquired = !0
      }
      start() {
        (0, Be.N)(!this.started), this.target._start(), this.started = !0
      }
      write(ee) {
        (0, Be.N)(this.started && !this.finalized), this.maybeTrackWrites(ee), this.target._write(ee, this.pos), this.pos += ee.byteLength
      }
      seek(ee) {
        this.pos = ee
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, Be.N)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, Be.N)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(ee) {
        if (!this.trackedWrites) return;
        let Me = this.getPos();
        if (Me < this.trackedStart) {
          if (Me + ee.byteLength <= this.trackedStart) return;
          ee = ee.subarray(this.trackedStart - Me), Me = 0
        }
        const Pe = Me + ee.byteLength - this.trackedStart;
        let Be = this.trackedWrites.byteLength;
        for (; Be < Pe;) Be *= 2;
        if (Be !== this.trackedWrites.byteLength) {
          const ee = new Uint8Array(Be);
          ee.set(this.trackedWrites, 0), this.trackedWrites = ee
        }
        this.trackedWrites.set(ee, Me - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, Me + ee.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const ee = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, ee
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);