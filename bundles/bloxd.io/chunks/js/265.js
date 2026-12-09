/*! For license information please see pj3onf.265.bc29ff99.chunk.js.LICENSE.txt */
export const id = 265;
export const ids = [265];
export const modules = {
  43877: (ee, Qe, je) => {
    function le() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function Me(ee) {
      return ee instanceof Uint8Array && (!le() || !Buffer.isBuffer(ee))
    }

    function ae(ee) {
      return ee instanceof ArrayBuffer
    }

    function Re(ee) {
      return !!le() && Buffer.isBuffer(ee)
    }
    var ne = je(43879).d,
      Ye = je(43885).c,
      re = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    Qe.c = function(ee) {
      if (!Me(ee) && !ae(ee) && !Re(ee)) throw new TypeError(re);
      var Qe = !1,
        je = !1;
      Me(ee) ? Qe = !0 : ae(ee) && (je = !0, ee = new Uint8Array(ee));
      var le, ne, oe, Ke = new Ye(ee),
        ie = Ke.maxCompressedLength();
      if (Qe ? (le = new Uint8Array(ie), oe = Ke.compressToBuffer(le)) : je ? (le = new ArrayBuffer(ie), ne = new Uint8Array(le), oe = Ke.compressToBuffer(ne)) : (le = Buffer.alloc(ie), oe = Ke.compressToBuffer(le)), !le.slice) {
        var Ae = new Uint8Array(Array.prototype.slice.call(le, 0, oe));
        if (Qe) return Ae;
        if (je) return Ae.buffer;
        throw new Error("Not implemented")
      }
      return le.slice(0, oe)
    }
  },
  43885: (ee, Qe) => {
    var je = new Array(15);

    function le(ee, Qe) {
      return 506832829 * ee >>> Qe
    }

    function Me(ee, Qe) {
      return ee[Qe] + (ee[Qe + 1] << 8) + (ee[Qe + 2] << 16) + (ee[Qe + 3] << 24)
    }

    function ae(ee, Qe, je) {
      return ee[Qe] === ee[je] && ee[Qe + 1] === ee[je + 1] && ee[Qe + 2] === ee[je + 2] && ee[Qe + 3] === ee[je + 3]
    }

    function Re(ee, Qe, je, le, Me) {
      return je <= 60 ? (le[Me] = je - 1 << 2, Me += 1) : je < 256 ? (le[Me] = 240, le[Me + 1] = je - 1, Me += 2) : (le[Me] = 244, le[Me + 1] = je - 1 & 255, le[Me + 2] = je - 1 >>> 8, Me += 3),
        function(ee, Qe, je, le, Me) {
          var ae;
          for (ae = 0; ae < Me; ae++) je[le + ae] = ee[Qe + ae]
        }(ee, Qe, le, Me, je), Me + je
    }

    function ne(ee, Qe, je, le) {
      return le < 12 && je < 2048 ? (ee[Qe] = 1 + (le - 4 << 2) + (je >>> 8 << 5), ee[Qe + 1] = 255 & je, Qe + 2) : (ee[Qe] = 2 + (le - 1 << 2), ee[Qe + 1] = 255 & je, ee[Qe + 2] = je >>> 8, Qe + 3)
    }

    function Ye(ee, Qe, je, le) {
      for (; le >= 68;) Qe = ne(ee, Qe, je, 64), le -= 64;
      return le > 64 && (Qe = ne(ee, Qe, je, 60), le -= 60), ne(ee, Qe, je, le)
    }

    function re(ee, Qe, ne, re, oe) {
      for (var Ke = 1; 1 << Ke <= ne && Ke <= 14;) Ke += 1;
      var ie = 32 - (Ke -= 1);
      "undefined" === typeof je[Ke] && (je[Ke] = new Uint16Array(1 << Ke));
      var Ae, we = je[Ke];
      for (Ae = 0; Ae < we.length; Ae++) we[Ae] = 0;
      var fe, Ne, Pe, me, pe, ce, ve, Se, he, Ge, Fe = Qe + ne,
        ge = Qe,
        te = Qe,
        Be = !0;
      if (ne >= 15)
        for (fe = Fe - 15, Pe = le(Me(ee, Qe += 1), ie); Be;) {
          ce = 32, me = Qe;
          do {
            if (Ne = Pe, ve = ce >>> 5, ce += 1, me = (Qe = me) + ve, Qe > fe) {
              Be = !1;
              break
            }
            Pe = le(Me(ee, me), ie), pe = ge + we[Ne], we[Ne] = Qe - ge
          } while (!ae(ee, Qe, pe));
          if (!Be) break;
          oe = Re(ee, te, Qe - te, re, oe);
          do {
            for (Se = Qe, he = 4; Qe + he < Fe && ee[Qe + he] === ee[pe + he];) he += 1;
            if (Qe += he, oe = Ye(re, oe, Se - pe, he), te = Qe, Qe >= fe) {
              Be = !1;
              break
            }
            we[le(Me(ee, Qe - 1), ie)] = Qe - 1 - ge, pe = ge + we[Ge = le(Me(ee, Qe), ie)], we[Ge] = Qe - ge
          } while (ae(ee, Qe, pe));
          if (!Be) break;
          Pe = le(Me(ee, Qe += 1), ie)
        }
      return te < Fe && (oe = Re(ee, te, Fe - te, re, oe)), oe
    }

    function oe(ee) {
      this.array = ee
    }
    oe.prototype.maxCompressedLength = function() {
      var ee = this.array.length;
      return 32 + ee + Math.floor(ee / 6)
    }, oe.prototype.compressToBuffer = function(ee) {
      var Qe, je = this.array,
        le = je.length,
        Me = 0,
        ae = 0;
      for (ae = function(ee, Qe, je) {
          do {
            Qe[je] = 127 & ee, (ee >>>= 7) > 0 && (Qe[je] += 128), je += 1
          } while (ee > 0);
          return je
        }(le, ee, ae); Me < le;) ae = re(je, Me, Qe = Math.min(le - Me, 65536), ee, ae), Me += Qe;
      return ae
    }, Qe.c = oe
  },
  43879: (ee, Qe) => {
    var je = [0, 255, 65535, 16777215, 4294967295];

    function le(ee, Qe, je, le, Me) {
      var ae;
      for (ae = 0; ae < Me; ae++) je[le + ae] = ee[Qe + ae]
    }

    function Me(ee, Qe, je, le) {
      var Me;
      for (Me = 0; Me < le; Me++) ee[Qe + Me] = ee[Qe - je + Me]
    }

    function ae(ee) {
      this.array = ee, this.pos = 0
    }
    ae.prototype.readUncompressedLength = function() {
      for (var ee, Qe, je = 0, le = 0; le < 32 && this.pos < this.array.length;) {
        if (ee = this.array[this.pos], this.pos += 1, (Qe = 127 & ee) << le >>> le !== Qe) return -1;
        if (je |= Qe << le, ee < 128) return je;
        le += 7
      }
      return -1
    }, ae.prototype.uncompressToBuffer = function(ee) {
      for (var Qe, ae, Re, ne, Ye = this.array, re = Ye.length, oe = this.pos, Ke = 0; oe < Ye.length;)
        if (Qe = Ye[oe], oe += 1, 0 === (3 & Qe)) {
          if ((ae = 1 + (Qe >>> 2)) > 60) {
            if (oe + 3 >= re) return !1;
            Re = ae - 60, ae = 1 + ((ae = Ye[oe] + (Ye[oe + 1] << 8) + (Ye[oe + 2] << 16) + (Ye[oe + 3] << 24)) & je[Re]), oe += Re
          }
          if (oe + ae > re) return !1;
          le(Ye, oe, ee, Ke, ae), oe += ae, Ke += ae
        } else {
          switch (3 & Qe) {
            case 1:
              ae = 4 + (Qe >>> 2 & 7), ne = Ye[oe] + (Qe >>> 5 << 8), oe += 1;
              break;
            case 2:
              if (oe + 1 >= re) return !1;
              ae = 1 + (Qe >>> 2), ne = Ye[oe] + (Ye[oe + 1] << 8), oe += 2;
              break;
            case 3:
              if (oe + 3 >= re) return !1;
              ae = 1 + (Qe >>> 2), ne = Ye[oe] + (Ye[oe + 1] << 8) + (Ye[oe + 2] << 16) + (Ye[oe + 3] << 24), oe += 4
          }
          if (0 === ne || ne > Ke) return !1;
          Me(ee, Ke, ne, ae), Ke += ae
        } return !0
    }, Qe.d = ae
  },
  39308: ee => {
    ee.exports = function(ee, Qe, je, le) {
      var Me = self || window;
      try {
        try {
          var ae;
          try {
            ae = new Me.Blob([ee])
          } catch (re) {
            (ae = new(Me.BlobBuilder || Me.WebKitBlobBuilder || Me.MozBlobBuilder || Me.MSBlobBuilder)).append(ee), ae = ae.getBlob()
          }
          var Re = Me.URL || Me.webkitURL,
            ne = Re.createObjectURL(ae),
            Ye = new Me[Qe](ne, je);
          return Re.revokeObjectURL(ne), Ye
        } catch (re) {
          return new Me[Qe]("data:application/javascript,".concat(encodeURIComponent(ee)), je)
        }
      } catch (re) {
        if (!le) throw Error("Inline worker is not supported");
        return new Me[Qe](le, je)
      }
    }
  },
  44036: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae,
      d: () => Me,
      f: () => re,
      h: () => Ae,
      k: () => Re,
      n: () => we
    });
    var le = je(44040);
    const Me = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      ae = [-1, 1, 2, 3, 4, 5, 6, 8],
      Re = ee => {
        if (!ee || ee.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const Qe = new le.d(ee),
          je = ne(Qe),
          {
            frequencyIndex: Me,
            sampleRate: Re
          } = Ye(Qe),
          re = Qe.readBits(4);
        let oe = null;
        re >= 1 && re <= 7 && (oe = ae[re]);
        let Ke = je,
          ie = !1,
          Ae = Re;
        if (5 === je || 29 === je) ie = 29 === je, Ae = Ye(Qe).sampleRate, Ke = ne(Qe), 22 === Ke && Qe.skipBits(4);
        else
          for (; Qe.getBitsLeft() > 15;) {
            const ee = Qe.pos;
            if (695 === Qe.readBits(11)) {
              5 === ne(Qe) && Qe.readBits(1) && (Ae = Ye(Qe).sampleRate, Qe.getBitsLeft() > 11 && 1352 === Qe.readBits(11) && (ie = !!Qe.readBits(1)));
              break
            }
            Qe.pos = ee + 1
          }
        return null !== oe && oe > 1 && (ie = !1), {
          objectType: je,
          coreObjectType: Ke,
          frequencyIndex: Me,
          channelConfiguration: re,
          outputSampleRate: Ae,
          outputNumberOfChannels: ie && 1 === oe ? 2 : oe
        }
      },
      ne = ee => {
        const Qe = ee.readBits(5);
        return 31 === Qe ? 32 + ee.readBits(6) : Qe
      },
      Ye = ee => {
        const Qe = ee.readBits(4);
        return 15 === Qe ? {
          frequencyIndex: Qe,
          sampleRate: ee.readBits(24)
        } : {
          frequencyIndex: Qe,
          sampleRate: Qe < Me.length ? Me[Qe] : null
        }
      },
      re = ee => {
        const Qe = 5 === ee.objectType || 29 === ee.objectType,
          je = 29 === ee.objectType,
          Me = Qe ? ee.outputSampleRate / 2 : ee.outputSampleRate,
          Re = je ? 1 : ee.outputNumberOfChannels,
          ne = ae.indexOf(Re);
        if (-1 === ne) throw new TypeError(`Unsupported number of channels: ${ee.outputNumberOfChannels}`);
        let Ye = 16;
        ee.objectType >= 32 && (Ye += 6), 15 === ie(Me) && (Ye += 24), Qe && (Ye += 9, 15 === ie(ee.outputSampleRate) && (Ye += 24));
        const re = Math.ceil(Ye / 8),
          Ae = new Uint8Array(re),
          we = new le.d(Ae);
        return oe(we, ee.objectType), Ke(we, Me), we.writeBits(4, ne), Qe && (Ke(we, ee.outputSampleRate), oe(we, 2)), we.writeBits(3, 0), Ae
      },
      oe = (ee, Qe) => {
        Qe < 32 ? ee.writeBits(5, Qe) : (ee.writeBits(5, 31), ee.writeBits(6, Qe - 32))
      },
      Ke = (ee, Qe) => {
        const je = ie(Qe);
        ee.writeBits(4, je), 15 === je && ee.writeBits(24, Qe)
      },
      ie = ee => {
        const Qe = Me.indexOf(ee);
        return -1 === Qe ? 15 : Qe
      },
      Ae = ee => {
        const Qe = new Uint8Array(7),
          je = new le.d(Qe),
          {
            coreObjectType: Me,
            frequencyIndex: ae,
            channelConfiguration: Re
          } = ee,
          ne = Me - 1;
        return je.writeBits(12, 4095), je.writeBits(1, 0), je.writeBits(2, 0), je.writeBits(1, 1), je.writeBits(2, ne), je.writeBits(4, ae), je.writeBits(1, 0), je.writeBits(3, Re), je.writeBits(1, 0), je.writeBits(1, 0), je.writeBits(1, 0), je.writeBits(1, 0), je.skipBits(13), je.writeBits(11, 2047), je.writeBits(2, 0), {
          header: Qe,
          bitstream: je
        }
      },
      we = (ee, Qe) => {
        ee.pos = 30, ee.writeBits(13, Qe)
      }
  },
  44040: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le
    });
    class le {
      constructor(ee) {
        this.bytes = ee, this.pos = 0
      }
      seekToByte(ee) {
        this.pos = 8 * ee
      }
      readBit() {
        const ee = Math.floor(this.pos / 8),
          Qe = this.bytes[ee] ?? 0,
          je = 7 - (7 & this.pos),
          le = (Qe & 1 << je) >> je;
        return this.pos++, le
      }
      readBits(ee) {
        if (1 === ee) return this.readBit();
        let Qe = 0;
        for (let je = 0; je < ee; je++) Qe <<= 1, Qe |= this.readBit();
        return Qe
      }
      writeBits(ee, Qe) {
        const je = this.pos + ee;
        for (let le = this.pos; le < je; le++) {
          const ee = Math.floor(le / 8);
          let Me = this.bytes[ee];
          const ae = 7 - (7 & le);
          Me &= ~(1 << ae), Me |= (Qe & 1 << je - le - 1) >> je - le - 1 << ae, this.bytes[ee] = Me
        }
        this.pos = je
      }
      copyBits(ee, Qe) {
        let je = 0;
        for (; je < ee - 7; je += 8) this.writeBits(8, Qe.readBits(8));
        const le = ee - je;
        le > 0 && this.writeBits(le, Qe.readBits(le))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const ee = this.pos / 8,
          Qe = this.bytes[ee] ?? 0;
        return this.pos += 8, Qe
      }
      skipBits(ee) {
        this.pos += ee
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const ee = new le(this.bytes);
        return ee.pos = this.pos, ee
      }
    }
  },
  44053: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => De,
      h: () => Ye,
      k: () => eQ,
      o: () => Ve,
      q: () => re,
      u: () => de,
      v: () => wQ,
      w: () => Pe,
      x: () => me,
      A: () => ue,
      B: () => ve,
      C: () => Ce,
      E: () => Ee,
      H: () => be,
      G: () => pe,
      I: () => te,
      M: () => we,
      Q: () => ge,
      S: () => He,
      U: () => ie,
      W: () => Ae,
      X: () => Ze,
      Z: () => KQ,
      bb: () => jQ,
      db: () => xe,
      eb: () => ke,
      hb: () => Xe,
      ib: () => ce,
      mb: () => We
    });
    var le = je(44046),
      Me = je(44017),
      ae = je(44056);
    const Re = [48e3, 44100, 32e3],
      ne = [24e3, 22050, 16e3];
    var Ye, re, oe = je(44040),
      Ke = je(44064);
    ! function(ee) {
      ee[ee.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", ee[ee.SLICE_DPA = 2] = "SLICE_DPA", ee[ee.SLICE_DPB = 3] = "SLICE_DPB", ee[ee.SLICE_DPC = 4] = "SLICE_DPC", ee[ee.IDR = 5] = "IDR", ee[ee.SEI = 6] = "SEI", ee[ee.SPS = 7] = "SPS", ee[ee.PPS = 8] = "PPS", ee[ee.AUD = 9] = "AUD", ee[ee.SPS_EXT = 13] = "SPS_EXT"
    }(Ye || (Ye = {})),
    function(ee) {
      ee[ee.RASL_N = 8] = "RASL_N", ee[ee.RASL_R = 9] = "RASL_R", ee[ee.BLA_W_LP = 16] = "BLA_W_LP", ee[ee.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", ee[ee.VPS_NUT = 32] = "VPS_NUT", ee[ee.SPS_NUT = 33] = "SPS_NUT", ee[ee.PPS_NUT = 34] = "PPS_NUT", ee[ee.AUD_NUT = 35] = "AUD_NUT", ee[ee.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", ee[ee.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(re || (re = {}));
    const ie = function*(ee) {
        let Qe = 0,
          je = -1;
        for (; Qe < ee.length - 2;) {
          const le = ee.indexOf(0, Qe);
          if (-1 === le || le >= ee.length - 2) break;
          Qe = le;
          let Me = 0;
          Qe + 3 < ee.length && 0 === ee[Qe + 1] && 0 === ee[Qe + 2] && 1 === ee[Qe + 3] ? Me = 4 : 0 === ee[Qe + 1] && 1 === ee[Qe + 2] && (Me = 3), 0 !== Me ? (-1 !== je && Qe > je && (yield {
            offset: je,
            length: Qe - je
          }), je = Qe + Me, Qe = je) : Qe++
        } - 1 !== je && je < ee.length && (yield {
          offset: je,
          length: ee.length - je
        })
      },
      Ae = function*(ee, Qe) {
        let je = 0;
        const le = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
        for (; je + Qe <= ee.length;) {
          let ee;
          1 === Qe ? ee = le.getUint8(je) : 2 === Qe ? ee = le.getUint16(je, !1) : 3 === Qe ? ee = (0, Me.wb)(le, je, !1) : ((0, Me.M)(4 === Qe), ee = le.getUint32(je, !1)), je += Qe, yield {
            offset: je,
            length: ee
          }, je += ee
        }
      },
      we = ee => 31 & ee,
      fe = ee => {
        const Qe = [],
          je = ee.length;
        for (let le = 0; le < je; le++) le + 2 < je && 0 === ee[le] && 0 === ee[le + 1] && 3 === ee[le + 2] ? (Qe.push(0, 0), le += 2) : Qe.push(ee[le]);
        return new Uint8Array(Qe)
      },
      Ne = new Uint8Array([0, 0, 0, 1]),
      Pe = ee => {
        const Qe = ee.reduce(((ee, Qe) => ee + Ne.byteLength + Qe.byteLength), 0),
          je = new Uint8Array(Qe);
        let le = 0;
        for (const Me of ee) je.set(Ne, le), le += Ne.byteLength, je.set(Me, le), le += Me.byteLength;
        return je
      },
      me = (ee, Qe) => {
        const je = ee.reduce(((ee, je) => ee + Qe + je.byteLength), 0),
          le = new Uint8Array(je);
        let ae = 0;
        for (const Re of ee) {
          const ee = new DataView(le.buffer, le.byteOffset, le.byteLength);
          switch (Qe) {
            case 1:
              ee.setUint8(ae, Re.byteLength);
              break;
            case 2:
              ee.setUint16(ae, Re.byteLength, !1);
              break;
            case 3:
              (0, Me.bd)(ee, ae, Re.byteLength, !1);
              break;
            case 4:
              ee.setUint32(ae, Re.byteLength, !1)
          }
          ae += Qe, le.set(Re, ae), ae += Re.byteLength
        }
        return le
      },
      pe = ee => {
        try {
          const Qe = [],
            je = [],
            le = [];
          for (const Me of ie(ee)) {
            const ae = ee.subarray(Me.offset, Me.offset + Me.length),
              Re = we(ae[0]);
            Re === Ye.SPS ? Qe.push(ae) : Re === Ye.PPS ? je.push(ae) : Re === Ye.SPS_EXT && le.push(ae)
          }
          if (0 === Qe.length) return null;
          if (0 === je.length) return null;
          const ae = Qe[0],
            Re = he(ae);
          (0, Me.M)(null !== Re);
          const ne = 100 === Re.profileIdc || 110 === Re.profileIdc || 122 === Re.profileIdc || 144 === Re.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: Re.profileIdc,
            profileCompatibility: Re.constraintFlags,
            avcLevelIndication: Re.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: Qe,
            pictureParameterSets: je,
            chromaFormat: ne ? Re.chromaFormatIdc : null,
            bitDepthLumaMinus8: ne ? Re.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: ne ? Re.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: ne ? le : null
          }
        } catch (Qe) {
          return ae.b._error("Error building AVC Decoder Configuration Record:", Qe), null
        }
      },
      ce = ee => {
        const Qe = [];
        Qe.push(ee.configurationVersion), Qe.push(ee.avcProfileIndication), Qe.push(ee.profileCompatibility), Qe.push(ee.avcLevelIndication), Qe.push(252 | 3 & ee.lengthSizeMinusOne), Qe.push(224 | 31 & ee.sequenceParameterSets.length);
        for (const je of ee.sequenceParameterSets) {
          const ee = je.byteLength;
          Qe.push(ee >> 8), Qe.push(255 & ee);
          for (let le = 0; le < ee; le++) Qe.push(je[le])
        }
        Qe.push(ee.pictureParameterSets.length);
        for (const je of ee.pictureParameterSets) {
          const ee = je.byteLength;
          Qe.push(ee >> 8), Qe.push(255 & ee);
          for (let le = 0; le < ee; le++) Qe.push(je[le])
        }
        if ((100 === ee.avcProfileIndication || 110 === ee.avcProfileIndication || 122 === ee.avcProfileIndication || 144 === ee.avcProfileIndication) && null !== ee.chromaFormat) {
          (0, Me.M)(null !== ee.bitDepthLumaMinus8), (0, Me.M)(null !== ee.bitDepthChromaMinus8), (0, Me.M)(null !== ee.sequenceParameterSetExt), Qe.push(252 | 3 & ee.chromaFormat), Qe.push(248 | 7 & ee.bitDepthLumaMinus8), Qe.push(248 | 7 & ee.bitDepthChromaMinus8), Qe.push(ee.sequenceParameterSetExt.length);
          for (const je of ee.sequenceParameterSetExt) {
            const ee = je.byteLength;
            Qe.push(ee >> 8), Qe.push(255 & ee);
            for (let le = 0; le < ee; le++) Qe.push(je[le])
          }
        }
        return new Uint8Array(Qe)
      },
      ve = ee => {
        try {
          const Qe = (0, Me.sd)(ee);
          let je = 0;
          const le = Qe.getUint8(je++),
            ae = Qe.getUint8(je++),
            Re = Qe.getUint8(je++),
            ne = Qe.getUint8(je++),
            Ye = 3 & Qe.getUint8(je++),
            re = 31 & Qe.getUint8(je++),
            oe = [];
          for (let Me = 0; Me < re; Me++) {
            const le = Qe.getUint16(je, !1);
            je += 2, oe.push(ee.subarray(je, je + le)), je += le
          }
          const Ke = Qe.getUint8(je++),
            ie = [];
          for (let Me = 0; Me < Ke; Me++) {
            const le = Qe.getUint16(je, !1);
            je += 2, ie.push(ee.subarray(je, je + le)), je += le
          }
          const Ae = {
            configurationVersion: le,
            avcProfileIndication: ae,
            profileCompatibility: Re,
            avcLevelIndication: ne,
            lengthSizeMinusOne: Ye,
            sequenceParameterSets: oe,
            pictureParameterSets: ie,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === ae || 110 === ae || 122 === ae || 144 === ae) && je + 4 <= ee.length) {
            const le = 3 & Qe.getUint8(je++),
              Me = 7 & Qe.getUint8(je++),
              ae = 7 & Qe.getUint8(je++),
              Re = Qe.getUint8(je++);
            Ae.chromaFormat = le, Ae.bitDepthLumaMinus8 = Me, Ae.bitDepthChromaMinus8 = ae;
            const ne = [];
            for (let Ye = 0; Ye < Re; Ye++) {
              const le = Qe.getUint16(je, !1);
              je += 2, ne.push(ee.subarray(je, je + le)), je += le
            }
            Ae.sequenceParameterSetExt = ne
          }
          return Ae
        } catch (Qe) {
          return ae.b._error("Error deserializing AVC Decoder Configuration Record:", Qe), null
        }
      },
      Se = {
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
      he = ee => {
        try {
          const Qe = fe(ee),
            je = new oe.d(Qe);
          je.skipBits(1), je.skipBits(2);
          if (7 !== je.readBits(5)) return null;
          const ae = je.readAlignedByte(),
            Re = je.readAlignedByte(),
            ne = je.readAlignedByte();
          (0, Me.Hc)(je);
          let Ye = 1,
            re = 0,
            Ke = 0,
            ie = 0;
          if (100 === ae || 110 === ae || 122 === ae || 244 === ae || 44 === ae || 83 === ae || 86 === ae || 118 === ae || 128 === ae) {
            Ye = (0, Me.Hc)(je), 3 === Ye && (ie = je.readBits(1)), re = (0, Me.Hc)(je), Ke = (0, Me.Hc)(je), je.skipBits(1);
            if (je.readBits(1))
              for (let ee = 0; ee < (3 !== Ye ? 8 : 12); ee++) {
                if (je.readBits(1)) {
                  const Qe = ee < 6 ? 16 : 64;
                  let le = 8,
                    ae = 8;
                  for (let ee = 0; ee < Qe; ee++) {
                    if (0 !== ae) {
                      ae = (le + (0, Me.Kc)(je) + 256) % 256
                    }
                    le = 0 === ae ? le : ae
                  }
                }
              }
          }(0, Me.Hc)(je);
          const Ae = (0, Me.Hc)(je);
          if (0 === Ae)(0, Me.Hc)(je);
          else if (1 === Ae) {
            je.skipBits(1), (0, Me.Kc)(je), (0, Me.Kc)(je);
            const ee = (0, Me.Hc)(je);
            for (let Qe = 0; Qe < ee; Qe++)(0, Me.Kc)(je)
          }(0, Me.Hc)(je), je.skipBits(1);
          const we = (0, Me.Hc)(je),
            Ne = (0, Me.Hc)(je),
            Pe = 16 * (we + 1),
            me = 16 * (Ne + 1);
          let pe = Pe,
            ce = me;
          const ve = je.readBits(1);
          ve || je.skipBits(1), je.skipBits(1);
          if (je.readBits(1)) {
            const ee = (0, Me.Hc)(je),
              Qe = (0, Me.Hc)(je),
              le = (0, Me.Hc)(je),
              ae = (0, Me.Hc)(je);
            let Re, ne;
            if (0 === (0 === ie ? Ye : 0)) Re = 1, ne = 2 - ve;
            else {
              Re = 3 === Ye ? 1 : 2, ne = (1 === Ye ? 2 : 1) * (2 - ve)
            }
            pe -= Re * (ee + Qe), ce -= ne * (le + ae)
          }
          let he = 2,
            Fe = 2,
            ge = 2,
            te = 0,
            Be = {
              num: 1,
              den: 1
            },
            ze = null,
            Le = null,
            Te = null,
            Ue = null;
          const qe = je.pos;
          if (je.readBits(1)) {
            if (je.readBits(1)) {
              const ee = je.readBits(8);
              if (255 === ee) Be = {
                num: je.readBits(16),
                den: je.readBits(16)
              };
              else {
                const Qe = Se[ee];
                Qe && (Be = Qe)
              }
            }
            je.readBits(1) && je.skipBits(1);
            if (je.readBits(1)) {
              je.skipBits(3), te = je.readBits(1);
              je.readBits(1) && (he = je.readBits(8), Fe = je.readBits(8), ge = je.readBits(8))
            }
            je.readBits(1) && ((0, Me.Hc)(je), (0, Me.Hc)(je));
            je.readBits(1) && (je.skipBits(32), je.skipBits(32), je.skipBits(1));
            const ee = je.readBits(1);
            ee && Ge(je);
            const Qe = je.readBits(1);
            Qe && Ge(je), (ee || Qe) && je.skipBits(1), je.skipBits(1), Te = je.pos, Ue = je.readBits(1), Ue && (je.skipBits(1), (0, Me.Hc)(je), (0, Me.Hc)(je), (0, Me.Hc)(je), (0, Me.Hc)(je), ze = (0, Me.Hc)(je), Le = (0, Me.Hc)(je))
          }
          if (null === ze) {
            (0, Me.M)(null === Le);
            if (44 !== ae && 86 !== ae && 100 !== ae && 110 !== ae && 122 !== ae && 244 !== ae || !(16 & Re)) {
              const ee = we + 1,
                Qe = (2 - ve) * (Ne + 1),
                je = le.d.find((ee => ee.level >= ne)) ?? (0, Me.ic)(le.d),
                ae = Math.min(Math.floor(je.maxDpbMbs / (ee * Qe)), 16);
              ze = ae, Le = ae
            } else ze = 0, Le = 0
          }
          return (0, Me.M)(null !== Le), {
            emulationUnpreventedBytes: Qe,
            profileIdc: ae,
            constraintFlags: Re,
            levelIdc: ne,
            frameMbsOnlyFlag: ve,
            chromaFormatIdc: Ye,
            bitDepthLumaMinus8: re,
            bitDepthChromaMinus8: Ke,
            codedWidth: Pe,
            codedHeight: me,
            displayWidth: pe,
            displayHeight: ce,
            pixelAspectRatio: Be,
            colourPrimaries: he,
            matrixCoefficients: ge,
            transferCharacteristics: Fe,
            fullRangeFlag: te,
            numReorderFrames: ze,
            maxDecFrameBuffering: Le,
            vuiParametersFlagBitOffset: qe,
            bitstreamRestrictionFlagBitOffset: Te,
            bitstreamRestrictionFlag: Ue
          }
        } catch (Qe) {
          return ae.b._error("Error parsing AVC SPS:", Qe), null
        }
      },
      Ge = ee => {
        const Qe = (0, Me.Hc)(ee);
        ee.skipBits(4), ee.skipBits(4);
        for (let je = 0; je <= Qe; je++)(0, Me.Hc)(ee), (0, Me.Hc)(ee), ee.skipBits(1);
        ee.skipBits(5), ee.skipBits(5), ee.skipBits(5), ee.skipBits(5)
      },
      Fe = (ee, Qe) => {
        if (Qe.description) {
          const je = 3 & (0, Me.vd)(Qe.description)[21];
          return Ae(ee, je + 1)
        }
        return ie(ee)
      },
      ge = ee => ee >> 1 & 63,
      te = ee => {
        try {
          const Qe = [],
            je = [],
            le = [],
            Re = [];
          for (const Me of ie(ee)) {
            const ae = ee.subarray(Me.offset, Me.offset + Me.length),
              ne = ge(ae[0]);
            ne === re.VPS_NUT ? Qe.push(ae) : ne === re.SPS_NUT ? je.push(ae) : ne === re.PPS_NUT ? le.push(ae) : ne !== re.PREFIX_SEI_NUT && ne !== re.SUFFIX_SEI_NUT || Re.push(ae)
          }
          if (0 === je.length || 0 === le.length) return null;
          const ne = (ee => {
            try {
              const Qe = new oe.d(fe(ee));
              Qe.skipBits(16), Qe.readBits(4);
              const je = Qe.readBits(3),
                le = Qe.readBits(1),
                {
                  general_profile_space: ae,
                  general_tier_flag: Re,
                  general_profile_idc: ne,
                  general_profile_compatibility_flags: Ye,
                  general_constraint_indicator_flags: re,
                  general_level_idc: Ke
                } = Be(Qe, je);
              (0, Me.Hc)(Qe);
              const ie = (0, Me.Hc)(Qe);
              let Ae = 0;
              3 === ie && (Ae = Qe.readBits(1));
              const we = (0, Me.Hc)(Qe),
                Ne = (0, Me.Hc)(Qe);
              let Pe = we,
                me = Ne;
              if (Qe.readBits(1)) {
                const ee = (0, Me.Hc)(Qe),
                  je = (0, Me.Hc)(Qe),
                  le = (0, Me.Hc)(Qe),
                  ae = (0, Me.Hc)(Qe);
                let Re = 1,
                  ne = 1;
                const Ye = 0 === Ae ? ie : 0;
                1 === Ye ? (Re = 2, ne = 2) : 2 === Ye && (Re = 2, ne = 1), Pe -= (ee + je) * Re, me -= (le + ae) * ne
              }
              const pe = (0, Me.Hc)(Qe),
                ce = (0, Me.Hc)(Qe);
              (0, Me.Hc)(Qe);
              const ve = Qe.readBits(1);
              let Se = 0;
              for (let ee = ve ? 0 : je; ee <= je; ee++)(0, Me.Hc)(Qe), Se = (0, Me.Hc)(Qe), (0, Me.Hc)(Qe);
              (0, Me.Hc)(Qe), (0, Me.Hc)(Qe), (0, Me.Hc)(Qe), (0, Me.Hc)(Qe), (0, Me.Hc)(Qe), (0, Me.Hc)(Qe), Qe.readBits(1) && Qe.readBits(1) && ze(Qe), Qe.skipBits(1), Qe.skipBits(1), Qe.readBits(1) && (Qe.skipBits(4), Qe.skipBits(4), (0, Me.Hc)(Qe), (0, Me.Hc)(Qe), Qe.skipBits(1));
              const he = (0, Me.Hc)(Qe);
              if (Le(Qe, he), Qe.readBits(1)) {
                const ee = (0, Me.Hc)(Qe);
                for (let je = 0; je < ee; je++)(0, Me.Hc)(Qe), Qe.skipBits(1)
              }
              Qe.skipBits(1), Qe.skipBits(1);
              let Ge = 2,
                Fe = 2,
                ge = 2,
                te = 0,
                Te = 0,
                qe = {
                  num: 1,
                  den: 1
                };
              if (Qe.readBits(1)) {
                const ee = Ue(Qe, je);
                qe = ee.pixelAspectRatio, Ge = ee.colourPrimaries, Fe = ee.transferCharacteristics, ge = ee.matrixCoefficients, te = ee.fullRangeFlag, Te = ee.minSpatialSegmentationIdc
              }
              return {
                displayWidth: Pe,
                displayHeight: me,
                pixelAspectRatio: qe,
                colourPrimaries: Ge,
                transferCharacteristics: Fe,
                matrixCoefficients: ge,
                fullRangeFlag: te,
                maxDecFrameBuffering: Se + 1,
                spsMaxSubLayersMinus1: je,
                spsTemporalIdNestingFlag: le,
                generalProfileSpace: ae,
                generalTierFlag: Re,
                generalProfileIdc: ne,
                generalProfileCompatibilityFlags: Ye,
                generalConstraintIndicatorFlags: re,
                generalLevelIdc: Ke,
                chromaFormatIdc: ie,
                bitDepthLumaMinus8: pe,
                bitDepthChromaMinus8: ce,
                minSpatialSegmentationIdc: Te
              }
            } catch (Qe) {
              return ae.b._error("Error parsing HEVC SPS:", Qe), null
            }
          })(je[0]);
          if (!ne) return null;
          let Ye = 0;
          if (le.length > 0) {
            const ee = le[0],
              Qe = new oe.d(fe(ee));
            Qe.skipBits(16), (0, Me.Hc)(Qe), (0, Me.Hc)(Qe), Qe.skipBits(1), Qe.skipBits(1), Qe.skipBits(3), Qe.skipBits(1), Qe.skipBits(1), (0, Me.Hc)(Qe), (0, Me.Hc)(Qe), (0, Me.Kc)(Qe), Qe.skipBits(1), Qe.skipBits(1), Qe.readBits(1) && (0, Me.Hc)(Qe), (0, Me.Kc)(Qe), (0, Me.Kc)(Qe), Qe.skipBits(1), Qe.skipBits(1), Qe.skipBits(1), Qe.skipBits(1);
            const je = Qe.readBits(1),
              ae = Qe.readBits(1);
            Ye = je || ae ? je && !ae ? 2 : !je && ae ? 3 : 0 : 0
          }
          const Ke = [...Qe.length ? [{
            arrayCompleteness: 1,
            nalUnitType: re.VPS_NUT,
            nalUnits: Qe
          }] : [], ...je.length ? [{
            arrayCompleteness: 1,
            nalUnitType: re.SPS_NUT,
            nalUnits: je
          }] : [], ...le.length ? [{
            arrayCompleteness: 1,
            nalUnitType: re.PPS_NUT,
            nalUnits: le
          }] : [], ...Re.length ? [{
            arrayCompleteness: 1,
            nalUnitType: ge(Re[0][0]),
            nalUnits: Re
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: ne.generalProfileSpace,
            generalTierFlag: ne.generalTierFlag,
            generalProfileIdc: ne.generalProfileIdc,
            generalProfileCompatibilityFlags: ne.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: ne.generalConstraintIndicatorFlags,
            generalLevelIdc: ne.generalLevelIdc,
            minSpatialSegmentationIdc: ne.minSpatialSegmentationIdc,
            parallelismType: Ye,
            chromaFormatIdc: ne.chromaFormatIdc,
            bitDepthLumaMinus8: ne.bitDepthLumaMinus8,
            bitDepthChromaMinus8: ne.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: ne.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: ne.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: Ke
          }
        } catch (Qe) {
          return ae.b._error("Error building HEVC Decoder Configuration Record:", Qe), null
        }
      },
      Be = (ee, Qe) => {
        const je = ee.readBits(2),
          le = ee.readBits(1),
          Me = ee.readBits(5);
        let ae = 0;
        for (let oe = 0; oe < 32; oe++) ae = ae << 1 | ee.readBits(1);
        const Re = new Uint8Array(6);
        for (let oe = 0; oe < 6; oe++) Re[oe] = ee.readBits(8);
        const ne = ee.readBits(8),
          Ye = [],
          re = [];
        for (let oe = 0; oe < Qe; oe++) Ye.push(ee.readBits(1)), re.push(ee.readBits(1));
        if (Qe > 0)
          for (let oe = Qe; oe < 8; oe++) ee.skipBits(2);
        for (let oe = 0; oe < Qe; oe++) Ye[oe] && ee.skipBits(88), re[oe] && ee.skipBits(8);
        return {
          general_profile_space: je,
          general_tier_flag: le,
          general_profile_idc: Me,
          general_profile_compatibility_flags: ae,
          general_constraint_indicator_flags: Re,
          general_level_idc: ne
        }
      },
      ze = ee => {
        for (let Qe = 0; Qe < 4; Qe++)
          for (let je = 0; je < (3 === Qe ? 2 : 6); je++) {
            if (ee.readBits(1)) {
              const je = Math.min(64, 1 << 4 + (Qe << 1));
              Qe > 1 && (0, Me.Kc)(ee);
              for (let Qe = 0; Qe < je; Qe++)(0, Me.Kc)(ee)
            } else(0, Me.Hc)(ee)
          }
      },
      Le = (ee, Qe) => {
        const je = [];
        for (let le = 0; le < Qe; le++) je[le] = Te(ee, le, Qe, je)
      },
      Te = (ee, Qe, je, le) => {
        let ae = 0,
          Re = 0,
          ne = 0;
        if (0 !== Qe && (Re = ee.readBits(1)), Re) {
          if (Qe === je) {
            ne = Qe - ((0, Me.Hc)(ee) + 1)
          } else ne = Qe - 1;
          ee.readBits(1), (0, Me.Hc)(ee);
          const Re = le[ne] ?? 0;
          for (let Qe = 0; Qe <= Re; Qe++) {
            ee.readBits(1) || ee.readBits(1)
          }
          ae = le[ne]
        } else {
          const Qe = (0, Me.Hc)(ee),
            je = (0, Me.Hc)(ee);
          for (let le = 0; le < Qe; le++)(0, Me.Hc)(ee), ee.readBits(1);
          for (let le = 0; le < je; le++)(0, Me.Hc)(ee), ee.readBits(1);
          ae = Qe + je
        }
        return ae
      },
      Ue = (ee, Qe) => {
        let je = 2,
          le = 2,
          ae = 2,
          Re = 0,
          ne = 0,
          Ye = {
            num: 1,
            den: 1
          };
        if (ee.readBits(1)) {
          const Qe = ee.readBits(8);
          if (255 === Qe) Ye = {
            num: ee.readBits(16),
            den: ee.readBits(16)
          };
          else {
            const ee = Se[Qe];
            ee && (Ye = ee)
          }
        }
        return ee.readBits(1) && ee.readBits(1), ee.readBits(1) && (ee.readBits(3), Re = ee.readBits(1), ee.readBits(1) && (je = ee.readBits(8), le = ee.readBits(8), ae = ee.readBits(8))), ee.readBits(1) && ((0, Me.Hc)(ee), (0, Me.Hc)(ee)), ee.readBits(1), ee.readBits(1), ee.readBits(1), ee.readBits(1) && ((0, Me.Hc)(ee), (0, Me.Hc)(ee), (0, Me.Hc)(ee), (0, Me.Hc)(ee)), ee.readBits(1) && (ee.readBits(32), ee.readBits(32), ee.readBits(1) && (0, Me.Hc)(ee), ee.readBits(1) && qe(ee, !0, Qe)), ee.readBits(1) && (ee.readBits(1), ee.readBits(1), ee.readBits(1), ne = (0, Me.Hc)(ee), (0, Me.Hc)(ee), (0, Me.Hc)(ee), (0, Me.Hc)(ee), (0, Me.Hc)(ee)), {
          pixelAspectRatio: Ye,
          colourPrimaries: je,
          transferCharacteristics: le,
          matrixCoefficients: ae,
          fullRangeFlag: Re,
          minSpatialSegmentationIdc: ne
        }
      },
      qe = (ee, Qe, je) => {
        let le = !1,
          ae = !1,
          Re = !1;
        Qe && (le = 1 === ee.readBits(1), ae = 1 === ee.readBits(1), (le || ae) && (Re = 1 === ee.readBits(1), Re && (ee.readBits(8), ee.readBits(5), ee.readBits(1), ee.readBits(5)), ee.readBits(4), ee.readBits(4), Re && ee.readBits(4), ee.readBits(5), ee.readBits(5), ee.readBits(5)));
        for (let ne = 0; ne <= je; ne++) {
          let Qe = !0;
          1 === ee.readBits(1) || (Qe = 1 === ee.readBits(1));
          let je = !1;
          Qe ? (0, Me.Hc)(ee) : je = 1 === ee.readBits(1);
          let ne = 1;
          if (!je) {
            ne = (0, Me.Hc)(ee) + 1
          }
          le && Je(ee, ne, Re), ae && Je(ee, ne, Re)
        }
      },
      Je = (ee, Qe, je) => {
        for (let le = 0; le < Qe; le++)(0, Me.Hc)(ee), (0, Me.Hc)(ee), je && ((0, Me.Hc)(ee), (0, Me.Hc)(ee)), ee.readBits(1)
      },
      We = ee => {
        const Qe = [];
        Qe.push(ee.configurationVersion), Qe.push((3 & ee.generalProfileSpace) << 6 | (1 & ee.generalTierFlag) << 5 | 31 & ee.generalProfileIdc), Qe.push(ee.generalProfileCompatibilityFlags >>> 24 & 255), Qe.push(ee.generalProfileCompatibilityFlags >>> 16 & 255), Qe.push(ee.generalProfileCompatibilityFlags >>> 8 & 255), Qe.push(255 & ee.generalProfileCompatibilityFlags), Qe.push(...ee.generalConstraintIndicatorFlags), Qe.push(255 & ee.generalLevelIdc), Qe.push(240 | ee.minSpatialSegmentationIdc >> 8 & 15), Qe.push(255 & ee.minSpatialSegmentationIdc), Qe.push(252 | 3 & ee.parallelismType), Qe.push(252 | 3 & ee.chromaFormatIdc), Qe.push(248 | 7 & ee.bitDepthLumaMinus8), Qe.push(248 | 7 & ee.bitDepthChromaMinus8), Qe.push(ee.avgFrameRate >> 8 & 255), Qe.push(255 & ee.avgFrameRate), Qe.push((3 & ee.constantFrameRate) << 6 | (7 & ee.numTemporalLayers) << 3 | (1 & ee.temporalIdNested) << 2 | 3 & ee.lengthSizeMinusOne), Qe.push(255 & ee.arrays.length);
        for (const je of ee.arrays) {
          Qe.push((1 & je.arrayCompleteness) << 7 | 63 & je.nalUnitType), Qe.push(je.nalUnits.length >> 8 & 255), Qe.push(255 & je.nalUnits.length);
          for (const ee of je.nalUnits) {
            Qe.push(ee.length >> 8 & 255), Qe.push(255 & ee.length);
            for (let je = 0; je < ee.length; je++) Qe.push(ee[je])
          }
        }
        return new Uint8Array(Qe)
      },
      Ce = ee => {
        try {
          const Qe = (0, Me.sd)(ee);
          let je = 0;
          const le = Qe.getUint8(je++),
            ae = Qe.getUint8(je++),
            Re = ae >> 6 & 3,
            ne = ae >> 5 & 1,
            Ye = 31 & ae,
            re = Qe.getUint32(je, !1);
          je += 4;
          const oe = ee.subarray(je, je + 6);
          je += 6;
          const Ke = Qe.getUint8(je++),
            ie = (15 & Qe.getUint8(je++)) << 8 | Qe.getUint8(je++),
            Ae = 3 & Qe.getUint8(je++),
            we = 3 & Qe.getUint8(je++),
            fe = 7 & Qe.getUint8(je++),
            Ne = 7 & Qe.getUint8(je++),
            Pe = Qe.getUint16(je, !1);
          je += 2;
          const me = Qe.getUint8(je++),
            pe = me >> 6 & 3,
            ce = me >> 3 & 7,
            ve = me >> 2 & 1,
            Se = 3 & me,
            he = Qe.getUint8(je++),
            Ge = [];
          for (let Me = 0; Me < he; Me++) {
            const le = Qe.getUint8(je++),
              Me = le >> 7 & 1,
              ae = 63 & le,
              Re = Qe.getUint16(je, !1);
            je += 2;
            const ne = [];
            for (let Ye = 0; Ye < Re; Ye++) {
              const le = Qe.getUint16(je, !1);
              je += 2, ne.push(ee.subarray(je, je + le)), je += le
            }
            Ge.push({
              arrayCompleteness: Me,
              nalUnitType: ae,
              nalUnits: ne
            })
          }
          return {
            configurationVersion: le,
            generalProfileSpace: Re,
            generalTierFlag: ne,
            generalProfileIdc: Ye,
            generalProfileCompatibilityFlags: re,
            generalConstraintIndicatorFlags: oe,
            generalLevelIdc: Ke,
            minSpatialSegmentationIdc: ie,
            parallelismType: Ae,
            chromaFormatIdc: we,
            bitDepthLumaMinus8: fe,
            bitDepthChromaMinus8: Ne,
            avgFrameRate: Pe,
            constantFrameRate: pe,
            numTemporalLayers: ce,
            temporalIdNested: ve,
            lengthSizeMinusOne: Se,
            arrays: Ge
          }
        } catch (Qe) {
          return ae.b._error("Error deserializing HEVC Decoder Configuration Record:", Qe), null
        }
      };
    var ye;
    ! function(ee) {
      ee[ee.audAllowed = 0] = "audAllowed", ee[ee.beforeFirstVcl = 1] = "beforeFirstVcl", ee[ee.afterFirstVcl = 2] = "afterFirstVcl", ee[ee.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", ee[ee.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(ye || (ye = {}));
    const Ie = {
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
      He = ee => {
        const Qe = new oe.d(ee);
        if (2 !== Qe.readBits(2)) return null;
        const je = Qe.readBits(1),
          ae = (Qe.readBits(1) << 1) + je;
        3 === ae && Qe.skipBits(1);
        if (1 === Qe.readBits(1)) return null;
        if (0 !== Qe.readBits(1)) return null;
        Qe.skipBits(2);
        if (4817730 !== Qe.readBits(24)) return null;
        let Re = 8;
        if (ae >= 2) {
          Re = Qe.readBits(1) ? 12 : 10
        }
        const ne = Qe.readBits(3);
        let Ye = 0,
          re = 0;
        if (7 !== ne) {
          if (re = Qe.readBits(1), 1 === ae || 3 === ae) {
            const ee = Qe.readBits(1),
              je = Qe.readBits(1);
            Ye = ee || je ? ee && !je ? 2 : 1 : 3, Qe.skipBits(1)
          } else Ye = 1
        } else Ye = 3, re = 1;
        const Ke = (Qe.readBits(16) + 1) * (Qe.readBits(16) + 1);
        let ie = (0, Me.ic)(le.s).level;
        for (const Me of le.s)
          if (Ke <= Me.maxPictureSize) {
            ie = Me.level;
            break
          } const Ae = Ie[ne];
        return {
          profile: ae,
          level: ie,
          bitDepth: Re,
          chromaSubsampling: Ye,
          videoFullRangeFlag: re,
          colourPrimaries: Ae?.colourPrimaries ?? 2,
          transferCharacteristics: Ae?.transferCharacteristics ?? 2,
          matrixCoefficients: Ae?.matrixCoefficients ?? 2
        }
      },
      se = function*(ee) {
        const Qe = new oe.d(ee),
          je = () => {
            let ee = 0;
            for (let je = 0; je < 8; je++) {
              const le = Qe.readAlignedByte();
              if (ee += (127 & le) * 2 ** (7 * je), !(128 & le)) break;
              if (7 === je && 128 & le) return null
            }
            return ee > 2 ** 32 - 1 ? null : ee
          };
        for (; Qe.getBitsLeft() >= 8;) {
          Qe.skipBits(1);
          const le = Qe.readBits(4),
            ae = Qe.readBits(1),
            Re = Qe.readBits(1);
          let ne;
          if (Qe.skipBits(1), ae && Qe.skipBits(8), Re) {
            const ee = je();
            if (null === ee) return;
            ne = ee
          } else ne = Math.floor(Qe.getBitsLeft() / 8);
          (0, Me.M)(Qe.pos % 8 === 0), yield {
            type: le,
            data: ee.subarray(Qe.pos / 8, Qe.pos / 8 + ne)
          }, Qe.skipBits(8 * ne)
        }
      },
      be = ee => {
        for (const {
            type: Qe,
            data: je
          }
          of se(ee)) {
          if (1 !== Qe) continue;
          const ee = new oe.d(je),
            le = ee.readBits(3),
            Me = (ee.readBits(1), ee.readBits(1));
          let ae = 0,
            Re = 0,
            ne = 0;
          if (Me) ae = ee.readBits(5);
          else {
            let Qe = 0;
            if (ee.readBits(1)) {
              ee.skipBits(32), ee.skipBits(32);
              if (ee.readBits(1)) {
                let Qe = 0;
                for (; Qe < 32 && !ee.readBits(1);) Qe++;
                Qe < 32 && ee.skipBits(Qe)
              }
              Qe = ee.readBits(1), Qe && (ne = ee.readBits(5), ee.skipBits(32), ee.skipBits(5), ee.skipBits(5))
            }
            const je = ee.readBits(1),
              le = ee.readBits(5);
            for (let Me = 0; Me <= le; Me++) {
              ee.skipBits(12);
              const le = ee.readBits(5);
              if (0 === Me && (ae = le), le > 7) {
                const Qe = ee.readBits(1);
                0 === Me && (Re = Qe)
              }
              if (Qe) {
                if (ee.readBits(1)) {
                  const Qe = ne + 1;
                  ee.skipBits(Qe), ee.skipBits(Qe), ee.skipBits(1)
                }
              }
              if (je) {
                ee.readBits(1) && ee.skipBits(4)
              }
            }
          }
          const Ye = ee.readBits(4),
            re = ee.readBits(4),
            Ke = Ye + 1;
          ee.skipBits(Ke);
          const ie = re + 1;
          ee.skipBits(ie);
          let Ae = 0;
          if (Ae = Me ? 0 : ee.readBits(1), Ae && (ee.skipBits(4), ee.skipBits(3)), ee.skipBits(1), ee.skipBits(1), ee.skipBits(1), !Me) {
            ee.skipBits(1), ee.skipBits(1), ee.skipBits(1), ee.skipBits(1);
            const Qe = ee.readBits(1);
            Qe && (ee.skipBits(1), ee.skipBits(1));
            let je = 0;
            if (je = ee.readBits(1) ? 2 : ee.readBits(1), je > 0) {
              ee.readBits(1) || ee.skipBits(1)
            }
            Qe && ee.skipBits(3)
          }
          ee.skipBits(1), ee.skipBits(1), ee.skipBits(1);
          const we = ee.readBits(1);
          let fe = 8;
          if (2 === le && we) {
            fe = ee.readBits(1) ? 12 : 10
          } else le <= 2 && (fe = we ? 10 : 8);
          let Ne = 0;
          1 !== le && (Ne = ee.readBits(1));
          let Pe = 2,
            me = 2,
            pe = 2;
          ee.readBits(1) && (Pe = ee.readBits(8), me = ee.readBits(8), pe = ee.readBits(8));
          let ce = 0,
            ve = 1,
            Se = 1,
            he = 0;
          return Ne ? ce = ee.readBits(1) : 1 === Pe && 13 === me && 0 === pe ? (ce = 1, ve = 0, Se = 0) : (ce = ee.readBits(1), 0 === le ? (ve = 1, Se = 1) : 1 === le ? (ve = 0, Se = 0) : 12 === fe ? (ve = ee.readBits(1), Se = ve ? ee.readBits(1) : 0) : (ve = 1, Se = 0), ve && Se && (he = ee.readBits(2))), {
            profile: le,
            level: ae,
            tier: Re,
            bitDepth: fe,
            monochrome: Ne,
            chromaSubsamplingX: ve,
            chromaSubsamplingY: Se,
            chromaSamplePosition: he,
            videoFullRangeFlag: ce,
            colourPrimaries: Pe,
            transferCharacteristics: me,
            matrixCoefficients: pe
          }
        }
        return null
      },
      de = ee => 2 !== ee.colourPrimaries || 2 !== ee.transferCharacteristics || 2 !== ee.matrixCoefficients,
      ke = ee => {
        const Qe = (0, Me.sd)(ee),
          je = Qe.getUint8(9),
          le = Qe.getUint16(10, !0),
          ae = Qe.getUint32(12, !0),
          Re = Qe.getInt16(16, !0),
          ne = Qe.getUint8(18);
        let Ye = null;
        return ne && (Ye = ee.subarray(19, 21 + je)), {
          outputChannelCount: je,
          preSkip: le,
          inputSampleRate: ae,
          outputGain: Re,
          channelMappingFamily: ne,
          channelMappingTable: Ye
        }
      },
      Oe = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      Xe = ee => {
        const Qe = ee[0] >> 3,
          je = 3 & ee[0];
        let le;
        return le = 0 === je ? 1 : 1 === je || 2 === je ? 2 : 63 & ee[1], {
          durationInSamples: Oe[Qe] * le
        }
      },
      xe = ee => {
        if (ee.length < 7) throw new Error("Setup header is too short.");
        if (5 !== ee[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...ee.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const Qe = ee.length,
          je = new Uint8Array(Qe);
        for (let oe = 0; oe < Qe; oe++) je[oe] = ee[Qe - 1 - oe];
        const le = new oe.d(je);
        let Me = 0;
        for (; le.getBitsLeft() > 97;)
          if (1 === le.readBits(1)) {
            Me = le.pos;
            break
          } if (0 === Me) throw new Error("Invalid Setup header: framing bit not found.");
        let ae = 0,
          Re = !1,
          ne = 0;
        for (; le.getBitsLeft() >= 97;) {
          const ee = le.pos,
            Qe = le.readBits(8),
            je = le.readBits(16),
            Me = le.readBits(16);
          if (Qe > 63 || 0 !== je || 0 !== Me) {
            le.pos = ee;
            break
          }
          if (le.skipBits(1), ae++, ae > 64) break;
          le.clone().readBits(6) + 1 === ae && (Re = !0, ne = ae)
        }
        if (!Re) throw new Error("Invalid Setup header: mode header not found.");
        if (ne > 63) throw new Error(`Unsupported mode count: ${ne}.`);
        const Ye = ne;
        le.pos = 0, le.skipBits(Me);
        const re = Array(Ye).fill(0);
        for (let oe = Ye - 1; oe >= 0; oe--) le.skipBits(40), re[oe] = le.readBits(1);
        return {
          modeBlockflags: re
        }
      },
      Ee = (ee, Qe, je) => {
        switch (ee) {
          case "avc":
            for (const ee of ((ee, Qe) => {
                if (Qe.description) {
                  const je = 3 & (0, Me.vd)(Qe.description)[4];
                  return Ae(ee, je + 1)
                }
                return ie(ee)
              })(je, Qe)) {
              const Qe = je[ee.offset],
                le = we(Qe);
              if (le >= Ye.NON_IDR_SLICE && le <= Ye.SLICE_DPC) return "delta";
              if (le === Ye.IDR) return "key";
              if (le === Ye.SEI && !(0, Me.Fb)()) {
                const Qe = je.subarray(ee.offset, ee.offset + ee.length),
                  le = fe(Qe);
                let ae = 1;
                do {
                  let ee = 0;
                  for (;;) {
                    const Qe = le[ae++];
                    if (void 0 === Qe) break;
                    if (ee += Qe, Qe < 255) break
                  }
                  let Qe = 0;
                  for (;;) {
                    const ee = le[ae++];
                    if (void 0 === ee) break;
                    if (Qe += ee, ee < 255) break
                  }
                  if (ee === 6) {
                    const ee = new oe.d(le);
                    ee.pos = 8 * ae;
                    const Qe = (0, Me.Hc)(ee),
                      je = ee.readBits(1);
                    if (0 === Qe && 1 === je) return "key"
                  }
                  ae += Qe
                } while (ae < le.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const ee of Fe(je, Qe)) {
              const Qe = ge(je[ee.offset]);
              if (Qe < re.BLA_W_LP) return "delta";
              if (Qe <= re.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & je[0]) ? "key" : "delta";
          case "vp9": {
            const ee = new oe.d(je);
            if (2 !== ee.readBits(2)) return null;
            const Qe = ee.readBits(1);
            3 === (ee.readBits(1) << 1) + Qe && ee.skipBits(1);
            if (ee.readBits(1)) return null;
            return 0 === ee.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let ee = !1;
            for (const {
                type: Qe,
                data: le
              }
              of se(je))
              if (1 === Qe) {
                const Qe = new oe.d(le);
                Qe.skipBits(4), ee = !!Qe.readBits(1)
              } else if (3 === Qe || 6 === Qe || 7 === Qe) {
              if (ee) return "key";
              const Qe = new oe.d(le);
              if (Qe.readBits(1)) return null;
              return 0 === Qe.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, Me.K)(ee), (0, Me.M)(!1)
        }
      };
    var Ve;
    ! function(ee) {
      ee[ee.STREAMINFO = 0] = "STREAMINFO", ee[ee.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", ee[ee.PICTURE = 6] = "PICTURE"
    }(Ve || (Ve = {}));
    const ue = (ee, Qe, je) => {
        const le = [ee],
          ae = Me.ld.encode(Ke.c);
        let Re = new Uint8Array(4 + ae.length),
          ne = new DataView(Re.buffer);
        ne.setUint32(0, ae.length, !0), Re.set(ae, 4), le.push(Re);
        const Ye = [],
          re = (ee, Qe) => {
            const je = `${ee}=${Qe}`,
              ae = Me.ld.encode(je);
            Re = new Uint8Array(4 + ae.length), ne = new DataView(Re.buffer), ne.setUint32(0, ae.length, !0), Re.set(ae, 4), le.push(Re), Ye.push(ee)
          };
        for (const {
            key: Ke,
            value: fe
          }
          of(0, Me.fc)(Qe)) switch (Ke) {
          case "title":
            re("TITLE", fe);
            break;
          case "description":
            re("DESCRIPTION", fe);
            break;
          case "artist":
            re("ARTIST", fe);
            break;
          case "album":
            re("ALBUM", fe);
            break;
          case "albumArtist":
            re("ALBUMARTIST", fe);
            break;
          case "genre":
            re("GENRE", fe);
            break;
          case "date":
            re("DATE", fe.toISOString().slice(0, 10));
            break;
          case "comment":
            re("COMMENT", fe);
            break;
          case "lyrics":
            re("LYRICS", fe);
            break;
          case "trackNumber":
            re("TRACKNUMBER", fe.toString());
            break;
          case "tracksTotal":
            re("TRACKTOTAL", fe.toString());
            break;
          case "discNumber":
            re("DISCNUMBER", fe.toString());
            break;
          case "discsTotal":
            re("DISCTOTAL", fe.toString());
            break;
          case "beatsPerMinute":
            re("BPM", fe.toString());
            break;
          case "images":
            if (!je) break;
            for (const ee of fe) {
              const Qe = "coverFront" === ee.kind ? 3 : "coverBack" === ee.kind ? 4 : 0,
                je = new Uint8Array(ee.mimeType.length);
              for (let Me = 0; Me < ee.mimeType.length; Me++) je[Me] = ee.mimeType.charCodeAt(Me);
              const le = Me.ld.encode(ee.description ?? ""),
                ae = new Uint8Array(8 + je.length + 4 + le.length + 16 + 4 + ee.data.length),
                Re = (0, Me.sd)(ae);
              Re.setUint32(0, Qe, !1), Re.setUint32(4, je.length, !1), ae.set(je, 8), Re.setUint32(8 + je.length, le.length, !1), ae.set(le, 12 + je.length), Re.setUint32(28 + je.length + le.length, ee.data.length, !1), ae.set(ee.data, 32 + je.length + le.length);
              re("METADATA_BLOCK_PICTURE", (0, Me.S)(ae))
            }
            break;
          case "raw":
            break;
          default:
            (0, Me.K)(Ke)
        }
        if (Qe.raw)
          for (const Me in Qe.raw) {
            const ee = Qe.raw[Me] ?? Qe.raw[Me.toLowerCase()];
            if ("vendor" !== Me && null != ee && !Ye.includes(Me))
              if ("string" === typeof ee) re(Me, ee);
              else if (Array.isArray(ee)) {
              if (ee.every((ee => "string" === typeof ee)))
                for (const Qe of ee) re(Me, Qe)
            }
          }
        const oe = new Uint8Array(4);
        (0, Me.sd)(oe).setUint32(0, Ye.length, !0), le.splice(2, 0, oe);
        const ie = le.reduce(((ee, Qe) => ee + Qe.length), 0),
          Ae = new Uint8Array(ie);
        let we = 0;
        for (const Me of le) Ae.set(Me, we), we += Me.length;
        return Ae
      },
      Ze = ee => {
        if (ee.length < 7) return null;
        if (11 !== ee[0] || 119 !== ee[1]) return null;
        const Qe = new oe.d(ee);
        Qe.skipBits(16), Qe.skipBits(16);
        const je = Qe.readBits(2);
        if (3 === je) return null;
        const le = Qe.readBits(6),
          Me = Qe.readBits(5);
        if (Me > 8) return null;
        const ae = Qe.readBits(3),
          Re = Qe.readBits(3);
        0 !== (1 & Re) && 1 !== Re && Qe.skipBits(2), 0 !== (4 & Re) && Qe.skipBits(2), 2 === Re && Qe.skipBits(2);
        return {
          fscod: je,
          bsid: Me,
          bsmod: ae,
          acmod: Re,
          lfeon: Qe.readBits(1),
          bitRateCode: Math.floor(le / 2)
        }
      },
      De = new Uint8Array([5, 4, 65, 67, 45, 51]),
      eQ = new Uint8Array([5, 4, 69, 65, 67, 51]),
      QQ = [1, 2, 3, 6],
      jQ = ee => {
        if (ee.length < 6) return null;
        if (11 !== ee[0] || 119 !== ee[1]) return null;
        const Qe = new oe.d(ee);
        Qe.skipBits(16);
        const je = Qe.readBits(2);
        if (Qe.skipBits(3), 0 !== je && 2 !== je) return null;
        const le = Qe.readBits(11),
          Me = Qe.readBits(2);
        let ae, Ye = 0;
        3 === Me ? (Ye = Qe.readBits(2), ae = 3) : ae = Qe.readBits(2);
        const re = Qe.readBits(3),
          Ke = Qe.readBits(1),
          ie = Qe.readBits(5);
        if (ie < 11 || ie > 16) return null;
        const Ae = QQ[ae];
        let we;
        we = Me < 3 ? Re[Me] / 1e3 : ne[Ye] / 1e3;
        return {
          dataRate: Math.round((le + 1) * we / (16 * Ae)),
          substreams: [{
            fscod: Me,
            fscod2: Ye,
            bsid: ie,
            bsmod: 0,
            acmod: re,
            lfeon: Ke,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      lQ = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      MQ = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      aQ = [16, 16, 20, 20, 0, 24, 24, 0],
      RQ = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      nQ = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      YQ = [32e3, 44100, 48e3, 0],
      rQ = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      oQ = [512, 1024, 2048, 4096],
      KQ = ee => {
        const Qe = iQ(ee),
          je = (0, Me.sd)(ee);
        let le = Qe ? 4 * Math.ceil(Qe.frameSize / 4) : 0,
          ae = null;
        for (; le + 4 <= ee.length && 1683496997 === je.getUint32(le);) {
          const Qe = AQ(ee.subarray(le));
          if (!Qe) break;
          ae ??= Qe, le += Qe.frameSize
        }
        if (Qe) return {
          frameSize: ae ? le : Qe.frameSize,
          sampleRate: Qe.sampleRate,
          numberOfChannels: Qe.numberOfChannels,
          sampleCount: Qe.sampleCount,
          channelLayout: Qe.channelLayout,
          pcmResolution: Qe.pcmResolution,
          bitRate: Qe.bitRate,
          core: Qe,
          hasExtensions: null !== ae
        };
        if (!ae?.asset) return null;
        const {
          asset: Re
        } = ae;
        return {
          frameSize: le,
          sampleRate: Re.sampleRate,
          numberOfChannels: Re.numberOfChannels,
          sampleCount: Re.sampleCount,
          channelLayout: Re.channelLayout,
          pcmResolution: Re.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      iQ = ee => {
        if (ee.length < 18) return null;
        if (127 !== ee[0] || 254 !== ee[1] || 128 !== ee[2] || 1 !== ee[3]) return null;
        const Qe = new oe.d(ee);
        if (Qe.skipBits(32), Qe.skipBits(1), 31 !== Qe.readBits(5)) return null;
        const je = Qe.readBits(1),
          le = Qe.readBits(7) + 1;
        if (le % 8 !== 0) return null;
        const Me = Qe.readBits(14) + 1;
        if (Me < 96) return null;
        const ae = Qe.readBits(6);
        if (ae >= RQ.length) return null;
        const Re = lQ[Qe.readBits(4)];
        if (0 === Re) return null;
        const ne = MQ[Qe.readBits(5)];
        if (0 !== Qe.readBits(1)) return null;
        Qe.skipBits(4), Qe.skipBits(5);
        const Ye = Qe.readBits(2);
        if (3 === Ye) return null;
        Qe.skipBits(1), je && Qe.skipBits(16), Qe.skipBits(7);
        const re = aQ[Qe.readBits(3)];
        if (0 === re) return null;
        const Ke = 0 !== Ye;
        return {
          frameSize: Me,
          sampleRate: Re,
          numberOfChannels: RQ[ae] + (Ke ? 1 : 0),
          sampleCount: 32 * le,
          channelLayout: nQ[ae] | (Ke ? 8 : 0),
          amode: ae,
          lfePresent: Ke,
          bitRate: ne,
          pcmResolution: re
        }
      },
      AQ = ee => {
        if (ee.length < 10) return null;
        if (100 !== ee[0] || 88 !== ee[1] || 32 !== ee[2] || 37 !== ee[3]) return null;
        const Qe = new oe.d(ee);
        Qe.skipBits(32), Qe.skipBits(8);
        const je = Qe.readBits(2),
          le = Qe.readBits(1),
          ae = 8 + 4 * le,
          Re = 16 + 4 * le;
        Qe.skipBits(ae);
        const ne = Qe.readBits(Re) + 1,
          Ye = {
            frameSize: ne,
            asset: null
          };
        if (!Qe.readBits(1)) return Ye;
        const re = YQ[Qe.readBits(2)],
          Ke = 512 * (Qe.readBits(3) + 1);
        Qe.readBits(1) && Qe.skipBits(36);
        const ie = Qe.readBits(3) + 1,
          Ae = Qe.readBits(3) + 1,
          we = [];
        for (let Me = 0; Me < ie; Me++) we.push(Qe.readBits(je + 1));
        for (const oe of we) Qe.skipBits(8 * (0, Me.Cc)(oe));
        if (Qe.readBits(1)) {
          Qe.skipBits(2);
          const ee = Qe.readBits(2) + 1 << 2,
            je = Qe.readBits(2) + 1;
          Qe.skipBits(je * ee)
        }
        for (let Me = 0; Me < Ae; Me++) Qe.skipBits(Re);
        Qe.skipBits(9), Qe.skipBits(3), Qe.readBits(1) && Qe.skipBits(4), Qe.readBits(1) && Qe.skipBits(24), Qe.readBits(1) && Qe.skipBits(8 * (Qe.readBits(10) + 1));
        const fe = Qe.readBits(5) + 1,
          Ne = rQ[Qe.readBits(4)],
          Pe = Qe.readBits(8) + 1;
        let me = 0;
        if (Qe.readBits(1) && (Pe > 2 && Qe.skipBits(1), Pe > 6 && Qe.skipBits(1), Qe.readBits(1))) {
          const ee = Qe.readBits(2) + 1 << 2;
          me = Qe.readBits(ee)
        }
        return 0 === re || Qe.getBitsLeft() < 0 ? Ye : {
          frameSize: ne,
          asset: {
            sampleRate: Ne,
            numberOfChannels: Pe,
            sampleCount: Math.round(Ke * Ne / re),
            channelLayout: me,
            pcmResolution: fe
          }
        }
      },
      wQ = ee => {
        const Qe = new Uint8Array(20),
          je = (0, Me.sd)(Qe);
        je.setUint32(0, ee.sampleRate), je.setUint32(4, ee.bitRate), je.setUint32(8, ee.bitRate), Qe[12] = ee.pcmResolution;
        const le = ee.core && !ee.hasExtensions ? 1 : 0,
          ae = new oe.d(Qe);
        return ae.seekToByte(13), ae.writeBits(2, Math.max(oQ.indexOf(ee.sampleCount), 0)), ae.writeBits(5, le), ae.writeBits(1, ee.core?.lfePresent ? 1 : 0), ae.writeBits(6, ee.core?.amode ?? 0), ae.writeBits(14, ee.core ? ee.core.frameSize - 1 : 0), ae.writeBits(1, 0), ae.writeBits(3, 0), ae.writeBits(16, ee.channelLayout), ae.writeBits(1, 0), ae.writeBits(1, 0), ae.writeBits(1, 0), ae.writeBits(5, 0), Qe
      }
  },
  44046: (ee, Qe, je) => {
    je.d(Qe, {
      $: () => We,
      A: () => Se,
      B: () => ve,
      F: () => ce,
      I: () => ze,
      M: () => Be,
      O: () => te,
      S: () => ge,
      U: () => ye,
      Y: () => Ie,
      c: () => Ye,
      d: () => oe,
      f: () => ne,
      i: () => Ge,
      j: () => Re,
      m: () => re,
      q: () => ae,
      s: () => ie,
      t: () => he,
      w: () => pe
    });
    var le = je(44053),
      Me = je(44017);
    const ae = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      Re = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      ne = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      Ye = [...ne, ...Re],
      re = ["webvtt"],
      oe = [{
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
      ie = [{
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
      Ae = [{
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
      we = ".01.01.01.01.00",
      fe = ".0.110.01.01.01.0",
      Ne = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      Pe = ["dtsc", "dtsh", "dtsl", "dtse"],
      me = [{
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
      pe = (ee, Qe, je, le, ae) => {
        if ("avc" === ee) {
          const ee = 100,
            ae = Math.ceil(Qe / 16) * Math.ceil(je / 16),
            Re = oe.find((ee => ae <= ee.maxMacroblocks && le <= ee.maxBitrate)) ?? (0, Me.ic)(oe),
            ne = Re ? Re.level : 0;
          return `avc1.${ee.toString(16).padStart(2,"0")}${"00"}${ne.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === ee) {
          const ee = "",
            ae = 1,
            Re = "6",
            ne = Qe * je,
            Ye = Ke.find((ee => ne <= ee.maxPictureSize && le <= ee.maxBitrate)) ?? (0, Me.ic)(Ke),
            re = "B0";
          return `hev1.${ee}${ae}.${Re}.${Ye.tier}${Ye.level}.${re}`
        }
        if ("vp8" === ee) return "vp8";
        if ("vp9" === ee) {
          const ee = Qe * je,
            ae = "08";
          return `vp09.${"00"}.${(ie.find((Qe=>ee<=Qe.maxPictureSize&&le<=Qe.maxBitrate))??(0,Me.ic)(ie)).level.toString().padStart(2,"0")}.${ae}`
        }
        if ("av1" === ee) {
          const ee = 0,
            ae = Qe * je,
            Re = Ae.find((ee => ae <= ee.maxPictureSize && le <= ee.maxBitrate)) ?? (0, Me.ic)(Ae),
            ne = "08";
          return `av01.${ee}.${Re.level.toString().padStart(2,"0")}${Re.tier}.${ne}`
        }
        if ("prores" === ee) {
          const ee = 2073600,
            Me = Math.pow(Qe * je / ee, .95),
            Re = me.filter((ee => ee.alpha === ae));
          let ne = Re[0].fourCc,
            Ye = 1 / 0;
          for (const {
              fourCc: Qe,
              bitrate: je
            }
            of Re) {
            const ee = Math.abs(je * Me - le);
            ee < Ye && (Ye = ee, ne = Qe)
          }
          return ne
        }
        throw (0, Me.K)(ee), new TypeError(`Unhandled codec '${String(ee)}'.`)
      },
      ce = ee => {
        const Qe = ee.split(".");
        return [1, 1, Number(Qe[1]), 2, 1, Number(Qe[2]), 3, 1, Number(Qe[3]), 4, 1, Qe[4] ? Number(Qe[4]) : 1]
      },
      ve = ee => {
        const Qe = ee.split("."),
          je = Number(Qe[1]),
          le = Qe[2],
          Me = (je << 5) + Number(le.slice(0, -1)),
          ae = "H" === le.slice(-1) ? 1 : 0,
          Re = Number(Qe[3]);
        return [129, Me, (ae << 7) + ((8 === Re ? 0 : 1) << 6) + ((12 === Re ? 1 : 0) << 5) + ((Qe[4] ? Number(Qe[4]) : 0) << 4) + ((Qe[5] ? Number(Qe[5][0]) : 1) << 3) + ((Qe[5] ? Number(Qe[5][1]) : 1) << 2) + (Qe[5] ? Number(Qe[5][2]) : 0), 0]
      },
      Se = ee => {
        const {
          codec: Qe,
          codecDescription: je,
          colorSpace: ae,
          avcCodecInfo: Re,
          hevcCodecInfo: ne,
          vp9CodecInfo: Ye,
          av1CodecInfo: re,
          proresFormat: oe
        } = ee;
        if ("avc" === Qe) {
          if ((0, Me.M)(null !== ee.avcType), Re) {
            const Qe = new Uint8Array([Re.avcProfileIndication, Re.profileCompatibility, Re.avcLevelIndication]);
            return `avc${ee.avcType}.${(0,Me.T)(Qe)}`
          }
          if (!je || je.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${ee.avcType}.${(0,Me.T)(je.subarray(1,4))}`
        }
        if ("hevc" === Qe) {
          let ee, Qe, le, ae, Re, Ye;
          if (ne) ee = ne.generalProfileSpace, Qe = ne.generalProfileIdc, le = (0, Me.Lc)(ne.generalProfileCompatibilityFlags), ae = ne.generalTierFlag, Re = ne.generalLevelIdc, Ye = [...ne.generalConstraintIndicatorFlags];
          else {
            if (!je || je.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const ne = (0, Me.sd)(je),
              re = ne.getUint8(1);
            ee = re >> 6 & 3, Qe = 31 & re, le = (0, Me.Lc)(ne.getUint32(2)), ae = re >> 5 & 1, Re = ne.getUint8(12), Ye = [];
            for (let ee = 0; ee < 6; ee++) Ye.push(ne.getUint8(6 + ee))
          }
          let re = "hev1.";
          for (re += ["", "A", "B", "C"][ee] + Qe, re += ".", re += le.toString(16).toUpperCase(), re += ".", re += 0 === ae ? "L" : "H", re += Re; Ye.length > 0 && 0 === Ye[Ye.length - 1];) Ye.pop();
          return Ye.length > 0 && (re += ".", re += Ye.map((ee => ee.toString(16).toUpperCase())).join(".")), re
        }
        if ("vp8" === Qe) return "vp8";
        if ("vp9" === Qe) {
          if (!Ye) {
            const Qe = ee.width * ee.height;
            let je = (0, Me.ic)(ie).level;
            for (const ee of ie)
              if (Qe <= ee.maxPictureSize) {
                je = ee.level;
                break
              } return `vp09.00.${je.toString().padStart(2,"0")}.08`
          }
          let Qe = `vp09.${Ye.profile.toString().padStart(2,"0")}.${Ye.level.toString().padStart(2,"0")}.${Ye.bitDepth.toString().padStart(2,"0")}.${Ye.chromaSubsampling.toString().padStart(2,"0")}`;
          return Qe += `.${Ye.colourPrimaries.toString().padStart(2,"0")}.${Ye.transferCharacteristics.toString().padStart(2,"0")}.${Ye.matrixCoefficients.toString().padStart(2,"0")}.${Ye.videoFullRangeFlag.toString().padStart(2,"0")}`, Qe.endsWith(we) && (Qe = Qe.slice(0, -15)), Qe
        }
        if ("av1" === Qe) {
          if (!re) {
            const Qe = ee.width * ee.height;
            let je = (0, Me.ic)(ie).level;
            for (const ee of ie)
              if (Qe <= ee.maxPictureSize) {
                je = ee.level;
                break
              } return `av01.0.${je.toString().padStart(2,"0")}M.08`
          }
          const Qe = re.profile,
            je = re.level.toString().padStart(2, "0"),
            Re = re.tier ? "H" : "M",
            ne = re.bitDepth.toString().padStart(2, "0"),
            Ye = re.monochrome ? "1" : "0",
            oe = 100 * re.chromaSubsamplingX + 10 * re.chromaSubsamplingY + 1 * (re.chromaSubsamplingX && re.chromaSubsamplingY ? re.chromaSamplePosition : 0);
          let Ke, Ae, we, Ne;
          (0, le.u)(re) ? (Ke = re.colourPrimaries, Ae = re.transferCharacteristics, we = re.matrixCoefficients, Ne = re.videoFullRangeFlag) : (Ke = ae?.primaries ? Me.f[ae.primaries] : 1, Ae = ae?.transfer ? Me.y[ae.transfer] : 1, we = ae?.matrix ? Me.p[ae.matrix] : 1, Ne = ae?.fullRange ? 1 : 0);
          let Pe = `av01.${Qe}.${je}${Re}.${ne}`;
          return Pe += `.${Ye}.${oe.toString().padStart(3,"0")}`, Pe += `.${Ke.toString().padStart(2,"0")}`, Pe += `.${Ae.toString().padStart(2,"0")}`, Pe += `.${we.toString().padStart(2,"0")}`, Pe += `.${Ne}`, Pe.endsWith(fe) && (Pe = Pe.slice(0, -17)), Pe
        }
        if ("prores" === Qe) return oe ?? "apch";
        throw null !== Qe && (0, Me.K)(Qe), new TypeError(`Unhandled codec '${Qe}'.`)
      },
      he = (ee, Qe, je) => {
        if ("aac" === ee) return Qe >= 2 && je <= 24e3 ? "mp4a.40.29" : je <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === ee) return "mp3";
        if ("opus" === ee) return "opus";
        if ("vorbis" === ee) return "vorbis";
        if ("flac" === ee) return "flac";
        if ("ac3" === ee) return "ac-3";
        if ("eac3" === ee) return "ec-3";
        if ("dts" === ee) return "dtsc";
        if (Re.includes(ee)) return ee;
        throw new TypeError(`Unhandled codec '${ee}'.`)
      },
      Ge = 48e3,
      Fe = /^pcm-([usf])(\d+)(be)?$/,
      ge = ee => {
        if ((0, Me.M)(Re.includes(ee)), "ulaw" === ee) return {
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
        const Qe = Fe.exec(ee);
        let je;
        (0, Me.M)(Qe), je = "u" === Qe[1] ? "unsigned" : "s" === Qe[1] ? "signed" : "float";
        return {
          dataType: je,
          sampleSize: Number(Qe[2]) / 8,
          littleEndian: "be" !== Qe[3],
          silentValue: "pcm-u8" === ee ? 128 : 0
        }
      },
      te = ee => ee.startsWith("avc1") || ee.startsWith("avc3") ? "avc" : ee.startsWith("hev1") || ee.startsWith("hvc1") ? "hevc" : "vp8" === ee ? "vp8" : ee.startsWith("vp09") ? "vp9" : ee.startsWith("av01") ? "av1" : Ne.includes(ee) ? "prores" : "mp3" === ee || "mp4a.69" === ee || "mp4a.6B" === ee || "mp4a.6b" === ee || "mp4a.40.34" === ee ? "mp3" : ee.startsWith("mp4a.40.") || "mp4a.67" === ee ? "aac" : "opus" === ee || "Opus" === ee ? "opus" : "vorbis" === ee ? "vorbis" : "flac" === ee ? "flac" : "ac-3" === ee || "ac3" === ee ? "ac3" : "ec-3" === ee || "eac3" === ee ? "eac3" : Pe.includes(ee) ? "dts" : "ulaw" === ee ? "ulaw" : "alaw" === ee ? "alaw" : Fe.test(ee) ? ee : "webvtt" === ee ? "webvtt" : null,
      Be = ee => "avc" === ee ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === ee ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      ze = ee => "aac" === ee ? {
        aac: {
          format: "aac"
        }
      } : "opus" === ee ? {
        opus: {
          format: "opus"
        }
      } : {},
      Le = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...Ne],
      Te = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      Ue = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      qe = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      Je = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      We = (ee, Qe) => {
        if (!ee) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof ee) throw new TypeError("Video chunk metadata must be an object.");
        if (!ee.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof ee.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof ee.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!Le.some((Qe => ee.decoderConfig.codec.startsWith(Qe)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(ee.decoderConfig.codedWidth) || ee.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(ee.decoderConfig.codedHeight) || ee.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== ee.decoderConfig.displayAspectWidth && (!Number.isInteger(ee.decoderConfig.displayAspectWidth) || ee.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== ee.decoderConfig.displayAspectHeight && (!Number.isInteger(ee.decoderConfig.displayAspectHeight) || ee.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== ee.decoderConfig.displayAspectWidth !== (void 0 !== ee.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== ee.decoderConfig.description && !(0, Me.Db)(ee.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== ee.decoderConfig.colorSpace) {
          const {
            colorSpace: Qe
          } = ee.decoderConfig;
          if ("object" !== typeof Qe) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const je = Object.keys(Me.f);
          if (null != Qe.primaries && !je.includes(Qe.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${je.join(", ")}.`);
          const le = Object.keys(Me.y);
          if (null != Qe.transfer && !le.includes(Qe.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${le.join(", ")}.`);
          const ae = Object.keys(Me.p);
          if (null != Qe.matrix && !ae.includes(Qe.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${ae.join(", ")}.`);
          if (null != Qe.fullRange && "boolean" !== typeof Qe.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (ee.decoderConfig.codec.startsWith("avc1") || ee.decoderConfig.codec.startsWith("avc3")) {
          if (!Te.test(ee.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (ee.decoderConfig.codec.startsWith("hev1") || ee.decoderConfig.codec.startsWith("hvc1")) {
          if (!Ue.test(ee.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (ee.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== ee.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (ee.decoderConfig.codec.startsWith("vp09")) {
          if (!qe.test(ee.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (ee.decoderConfig.codec.startsWith("av01")) {
          if (!Je.test(ee.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (Ne.some((Qe => ee.decoderConfig.codec.startsWith(Qe))) && !Ne.some((Qe => ee.decoderConfig.codec === Qe))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Ne.join(", ")}.`);
        if (null !== Qe && te(ee.decoderConfig.codec) !== Qe) throw new TypeError(`Video chunk metadata decoder configuration codec string '${ee.decoderConfig.codec}' does not fit to the track codec '${Qe}'.`)
      },
      Ce = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      ye = (ee, Qe) => {
        if (!ee) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof ee) throw new TypeError("Audio chunk metadata must be an object.");
        if (!ee.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof ee.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof ee.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!Ce.some((Qe => ee.decoderConfig.codec.startsWith(Qe)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(ee.decoderConfig.sampleRate) || ee.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(ee.decoderConfig.numberOfChannels) || ee.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== ee.decoderConfig.description && !(0, Me.Db)(ee.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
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
          const Qe = 42;
          if (!ee.decoderConfig.description || ee.decoderConfig.description.byteLength < Qe) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (ee.decoderConfig.codec.startsWith("ac-3") || ee.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== ee.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (ee.decoderConfig.codec.startsWith("ec-3") || ee.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== ee.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (ee.decoderConfig.codec.startsWith("dts")) {
          if (!Pe.includes(ee.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${Pe.join(", ")}.`)
        } else if ((ee.decoderConfig.codec.startsWith("pcm") || ee.decoderConfig.codec.startsWith("ulaw") || ee.decoderConfig.codec.startsWith("alaw")) && !Re.includes(ee.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${Re.join(", ")}).`);
        if (null !== Qe && te(ee.decoderConfig.codec) !== Qe) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${ee.decoderConfig.codec}' does not fit to the track codec '${Qe}'.`)
      },
      Ie = ee => {
        if (!ee) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof ee) throw new TypeError("Subtitle metadata must be an object.");
        if (!ee.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof ee.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof ee.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  44096: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ie,
      h: () => Ke,
      j: () => Pe,
      n: () => Ye,
      q: () => me,
      t: () => re,
      v: () => Re
    });
    var le = je(44046),
      Me = je(44017),
      ae = je(44101);
    new Map, new Map;
    const Re = ee => {
        if (!ee || "object" !== typeof ee) throw new TypeError("Encoding config must be an object.");
        if (!le.q.includes(ee.codec)) throw new TypeError(`Invalid video codec '${ee.codec}'. Must be one of: ${le.q.join(", ")}.`);
        const Qe = ee.bitrate;
        if (void 0 === ee.quality && void 0 === Qe) throw new TypeError("config.quality must be provided.");
        if (void 0 !== ee.quality && void 0 !== Qe) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== ee.quality && !(ee.quality instanceof ie)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== Qe && !(Qe instanceof ie) && (!Number.isInteger(Qe) || Qe <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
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
          if (void 0 !== ee.transform.crop && (0, ae.i)(ee.transform.crop, "config.transform."), void 0 !== ee.transform.process && "function" !== typeof ee.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== ee.transform.frameRate && (!Number.isFinite(ee.transform.frameRate) || ee.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== ee.transform.force && "boolean" !== typeof ee.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== ee.onEncodedPacket && "function" !== typeof ee.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== ee.onEncoderConfig && "function" !== typeof ee.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== ee.onEncodedSample && "function" !== typeof ee.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        ne(ee.codec, ee)
      },
      ne = (ee, Qe) => {
        if (!Qe || "object" !== typeof Qe) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== Qe.alpha && !["discard", "keep"].includes(Qe.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const je = Qe.bitrateMode;
        if (void 0 !== je && !["constant", "variable"].includes(je)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== Qe.latencyMode && !["quality", "realtime"].includes(Qe.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== Qe.fullCodecString && "string" !== typeof Qe.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== Qe.fullCodecString && (0, le.O)(Qe.fullCodecString) !== ee) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ee}).`);
        if (void 0 !== Qe.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(Qe.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== Qe.scalabilityMode && "string" !== typeof Qe.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== Qe.contentHint && "string" !== typeof Qe.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      Ye = ee => {
        const Qe = ee.bitrateMode,
          je = ee.quality._toVideoRateControl(ee.codec, ee.width, ee.height, Qe),
          ae = (Qe, je, Me) => ({
            codec: ee.fullCodecString ?? (0, le.w)(ee.codec, ee.width, ee.height, Me, "keep" === ee.alpha),
            width: ee.width,
            height: ee.height,
            displayWidth: ee.squarePixelWidth,
            displayHeight: ee.squarePixelHeight,
            bitrate: Qe,
            bitrateMode: je,
            alpha: ee.alpha ?? "discard",
            framerate: ee.framerate,
            latencyMode: ee.latencyMode,
            hardwareAcceleration: ee.hardwareAcceleration,
            scalabilityMode: ee.scalabilityMode,
            contentHint: ee.contentHint,
            ...(0, le.M)(ee.codec)
          }),
          Re = [];
        return null !== je.quantizer && Re.push({
          config: ae(void 0, "quantizer", je.bitrate),
          quantizer: je.quantizer
        }), "quantizer" !== je.bitrateMode && Re.push({
          config: ae(je.bitrate, je.bitrateMode, je.bitrate),
          quantizer: null
        }), (0, Me.M)(Re.length > 0), Re
      },
      re = ee => {
        if (!ee || "object" !== typeof ee) throw new TypeError("Encoding config must be an object.");
        if (!le.c.includes(ee.codec)) throw new TypeError(`Invalid audio codec '${ee.codec}'. Must be one of: ${le.c.join(", ")}.`);
        const Qe = ee.bitrate;
        if (void 0 === ee.quality && void 0 === Qe && !le.j.includes(ee.codec) && "flac" !== ee.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== ee.quality && void 0 !== Qe) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== ee.quality && !(ee.quality instanceof ie)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== Qe && !(Qe instanceof ie) && (!Number.isInteger(Qe) || Qe <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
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
        oe(ee.codec, ee)
      },
      oe = (ee, Qe) => {
        if (!Qe || "object" !== typeof Qe) throw new TypeError("Encoding options must be an object.");
        const je = Qe.bitrateMode;
        if (void 0 !== je && !["constant", "variable"].includes(je)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== Qe.fullCodecString && "string" !== typeof Qe.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== Qe.fullCodecString && (0, le.O)(Qe.fullCodecString) !== ee) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ee}).`)
      },
      Ke = ee => {
        const Qe = ee.bitrateMode;
        return {
          codec: ee.fullCodecString ?? (0, le.t)(ee.codec, ee.numberOfChannels, ee.sampleRate),
          numberOfChannels: ee.numberOfChannels,
          sampleRate: ee.sampleRate,
          bitrate: ee.quality?._toAudioBitrate(ee.codec),
          bitrateMode: ee.quality?._bitrateMode ?? Qe,
          ...(0, le.I)(ee.codec)
        }
      };
    class ie {
      constructor(ee) {
        if ("number" !== typeof ee && "string" !== typeof ee || (ee = {
            quality: ee
          }), !ee || "object" !== typeof ee) throw new TypeError("options must be an object.");
        if (void 0 !== ee.bitrateMode && !["constant", "variable"].includes(ee.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in ee) {
          if ("string" === typeof ee.quality ? !(ee.quality in Ae) : "number" !== typeof ee.quality || Number.isNaN(ee.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== ee.preferBitrate && "boolean" !== typeof ee.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in ee || "quantizer" in ee) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof ee.quality ? Ae[ee.quality] : ee.quality, this._preferBitrate = ee.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== ee.bitrate && (!Number.isInteger(ee.bitrate) || ee.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== ee.quantizer && (!Number.isInteger(ee.quantizer) || ee.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === ee.bitrate && void 0 === ee.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in ee) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = ee.bitrate, this._quantizer = ee.quantizer
        }
        this._bitrateMode = ee.bitrateMode
      }
      _toVideoRateControl(ee, Qe, je, le) {
        const ae = we[ee];
        let Re, ne = null,
          Ye = this._bitrateMode ?? le ?? "variable";
        if (void 0 !== this._quantizer) {
          if (ae)
            if (this._quantizer < ae.min || this._quantizer > ae.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${ee}'; must be between ${ae.min} and ${ae.max}.`)
            } else ne = this._quantizer, void 0 === this._bitrate && (Ye = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${ee}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && ae && !this._preferBitrate && ((0, Me.M)(void 0 !== this._quality), ne = (0, Me.Z)(Math.round((0, Me.mc)(ae.worst, ae.best, this._quality)), ae.min, ae.max));
        if (void 0 !== this._bitrate) Re = this._bitrate;
        else {
          let le = this._quality;
          void 0 === le && ((0, Me.M)(null !== ne && ae), le = (0, Me.Z)((ne - ae.worst) / (ae.best - ae.worst), 0, 1)), Re = Ne(ee, Qe, je, fe(le))
        }
        return {
          quantizer: ne,
          bitrate: Re,
          bitrateMode: Ye
        }
      }
      _toVideoBitrate(ee, Qe, je) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, Me.M)(void 0 !== this._quality), Ne(ee, Qe, je, fe(this._quality)))
      }
      _toAudioBitrate(ee) {
        if (le.j.includes(ee) || "flac" === ee) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const Qe = fe(this._quality),
          je = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [ee];
        if (!je) throw new Error(`Unhandled codec: ${ee}`);
        let Me = je * Qe;
        if ("aac" === ee) {
          Me = [96e3, 128e3, 16e4, 192e3].reduce(((ee, Qe) => Math.abs(Qe - Me) < Math.abs(ee - Me) ? Qe : ee))
        } else if ("opus" === ee || "vorbis" === ee) Me = Math.max(6e3, Me);
        else if ("mp3" === ee) {
          Me = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((ee, Qe) => Math.abs(Qe - Me) < Math.abs(ee - Me) ? Qe : ee))
        }
        return 1e3 * Math.round(Me / 1e3)
      }
    }
    const Ae = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      we = {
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
      fe = ee => .3 * Math.exp(2.5538 * ee),
      Ne = (ee, Qe, je, le) => {
        const Me = Qe * je,
          ae = 3e6,
          Re = ae * Math.pow(Me / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [ee] * le;
        return 1e3 * Math.ceil(Re / 1e3)
      },
      Pe = (ee, Qe) => "avc" === ee ? {
        avc: {
          quantizer: Qe
        }
      } : "hevc" === ee ? {
        hevc: {
          quantizer: Qe
        }
      } : "vp9" === ee ? {
        vp9: {
          quantizer: Qe
        }
      } : "av1" === ee ? {
        av1: {
          quantizer: Qe
        }
      } : void(0, Me.M)(!1),
      me = (ee, Qe) => void 0 !== ee ? ee : void 0 !== Qe ? Qe instanceof ie ? Qe : new ie({
        bitrate: Qe
      }) : void 0
  },
  44056: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae
    });
    var le, Me = je(44017);
    ! function(ee) {
      ee[ee.Silent = 0] = "Silent", ee[ee.Errors = 1] = "Errors", ee[ee.Warnings = 2] = "Warnings", ee[ee.Info = 3] = "Info"
    }(le || (le = {}));
    class ae {
      constructor() {}
      static get level() {
        return ae._level
      }
      static set level(ee) {
        if (ee !== le.Silent && ee !== le.Errors && ee !== le.Warnings && ee !== le.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        ae._level = ee
      }
      static get _emitter() {
        return ae._emitterInstance ??= new Me.j
      }
      static on(ee, Qe, je) {
        return ae._emitter.on(ee, Qe, je)
      }
      static _error() {
        for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
        ae._emitter._emit("error", Qe), ae._level >= le.Errors && console.error(...Qe)
      }
      static _warn() {
        for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
        ae._emitter._emit("warn", Qe), ae._level >= le.Warnings && console.warn(...Qe)
      }
      static _info() {
        for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
        ae._emitter._emit("info", Qe), ae._level >= le.Info && console.info(...Qe)
      }
    }
    ae._level = le.Info, ae._emitterInstance = null
  },
  44104: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => re,
      f: () => oe,
      g: () => Ye,
      j: () => Ke,
      m: () => Re
    });
    je(44036);
    var le = je(44046);
    je(44017), je(44073);
    var Me = je(44092);
    je(44101), je(44096);
    je(44053), je(44056), "function" === typeof SuppressedError && SuppressedError;
    class ae {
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
    class Re extends ae {
      constructor(ee) {
        if (super(), !le.q.includes(ee)) throw new TypeError(`Invalid video codec '${ee}'. Must be one of: ${le.q.join(", ")}.`);
        this._codec = ee
      }
    }
    const ne = (ee, Qe) => {
      if (ee.metadata.hasOnlyKeyPackets && "key" !== Qe.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class Ye extends Re {
      constructor(ee) {
        super(ee)
      }
      add(ee, Qe) {
        if (!(ee instanceof Me.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (ee.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== Qe && (!Qe || "object" !== typeof Qe)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), ne(this._connectedTrack, ee), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, ee, Qe)
      }
    }
    class re extends ae {
      constructor(ee) {
        if (super(), !le.c.includes(ee)) throw new TypeError(`Invalid audio codec '${ee}'. Must be one of: ${le.c.join(", ")}.`);
        this._codec = ee
      }
    }
    class oe extends re {
      constructor(ee) {
        super(ee)
      }
      add(ee, Qe) {
        if (!(ee instanceof Me.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (ee.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== Qe && (!Qe || "object" !== typeof Qe)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, ee, Qe)
      }
    }
    class Ke extends ae {
      constructor(ee) {
        if (super(), !le.m.includes(ee)) throw new TypeError(`Invalid subtitle codec '${ee}'. Must be one of: ${le.m.join(", ")}.`);
        this._codec = ee
      }
    }
  },
  44022: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae,
      f: () => Ye,
      h: () => Me,
      i: () => ne,
      k: () => Re,
      n: () => re
    });
    var le = je(44017);
    class Me {
      constructor(ee, Qe) {
        if (this.data = ee, this.mimeType = Qe, !(ee instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof Qe) throw new TypeError("mimeType must be a string.")
      }
    }
    class ae {
      constructor(ee, Qe, je, le) {
        if (this.data = ee, this.mimeType = Qe, this.name = je, this.description = le, !(ee instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== Qe && "string" !== typeof Qe) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== je && "string" !== typeof je) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== le && "string" !== typeof le) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const Re = ee => {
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
          for (const Qe of ee.images) {
            if (!Qe || "object" !== typeof Qe) throw new TypeError("Each image in tags.images must be an object.");
            if (!(Qe.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof Qe.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(Qe.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== ee.comment && "string" !== typeof ee.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== ee.raw) {
          if (!ee.raw || "object" !== typeof ee.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const Qe of Object.values(ee.raw))
            if (null !== Qe && "string" !== typeof Qe && (!Array.isArray(Qe) || !Qe.every((ee => "string" === typeof ee))) && !(Qe instanceof Uint8Array) && !(Qe instanceof Me) && !(Qe instanceof ae) && !(0, le.Vb)(Qe)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      ne = ee => void 0 === ee.title && void 0 === ee.description && void 0 === ee.artist && void 0 === ee.album && void 0 === ee.albumArtist && void 0 === ee.trackNumber && void 0 === ee.tracksTotal && void 0 === ee.discNumber && void 0 === ee.discsTotal && void 0 === ee.genre && void 0 === ee.beatsPerMinute && void 0 === ee.date && void 0 === ee.lyrics && (!ee.images || 0 === ee.images.length) && void 0 === ee.comment && (void 0 === ee.raw || 0 === Object.keys(ee.raw).length),
      Ye = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      re = ee => {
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
  44017: (ee, Qe, je) => {
    function le(ee) {
      if (!ee) throw new Error("Assertion failed.")
    }
    je.d(Qe, {
      $c: () => Oe,
      B: () => Fe,
      Bb: () => pQ,
      Bd: () => BQ,
      Cc: () => QQ,
      Cd: () => IQ,
      D: () => Ve,
      Db: () => qe,
      Dd: () => ve,
      F: () => gQ,
      Fb: () => iQ,
      Gb: () => wQ,
      Gc: () => Ie,
      Hc: () => pe,
      J: () => FQ,
      K: () => se,
      Kb: () => oQ,
      Kc: () => ce,
      Lc: () => Ce,
      M: () => le,
      Mb: () => lQ,
      Mc: () => Ke,
      Nc: () => Ze,
      Ob: () => Be,
      P: () => ye,
      Qc: () => ue,
      Rb: () => me,
      S: () => cQ,
      T: () => We,
      Tc: () => Ae,
      Ub: () => hQ,
      Vb: () => bQ,
      X: () => Ye,
      Xc: () => CQ,
      Yb: () => NQ,
      Yc: () => ke,
      Z: () => Xe,
      Zb: () => Pe,
      ac: () => YQ,
      bb: () => yQ,
      bd: () => de,
      c: () => Je,
      cc: () => GQ,
      eb: () => PQ,
      ed: () => tQ,
      f: () => ze,
      fc: () => mQ,
      g: () => RQ,
      hb: () => Ue,
      hd: () => ge,
      ic: () => Ne,
      j: () => sQ,
      jb: () => fe,
      ld: () => te,
      mb: () => aQ,
      mc: () => xe,
      n: () => ne,
      ob: () => re,
      oc: () => AQ,
      p: () => Te,
      pb: () => He,
      pd: () => HQ,
      qc: () => Ee,
      s: () => ae,
      sb: () => De,
      sd: () => he,
      uc: () => we,
      vd: () => Se,
      w: () => MQ,
      wb: () => be,
      xc: () => Re,
      y: () => Le,
      yd: () => vQ,
      zb: () => eQ,
      zc: () => SQ
    });
    const Me = Math.PI / 180,
      ae = 180 / Math.PI,
      Re = ee => {
        const Qe = (ee % 360 + 360) % 360;
        if (0 === Qe || 90 === Qe || 180 === Qe || 270 === Qe) return Qe;
        throw new Error(`Invalid rotation ${ee}.`)
      },
      ne = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      Ye = (ee, Qe, je) => {
        const [le, Me, , ae, Re] = ee, ne = Math.abs(le) * Qe + Math.abs(ae) * je, Ye = Math.abs(Me) * Qe + Math.abs(Re) * je;
        return we(we(ie(-Qe / 2, -je / 2), ee), ie(ne / 2, Ye / 2))
      },
      re = ee => {
        const [Qe, je] = ee, le = Math.atan2(je, oe(ee) ? -Qe : Qe);
        return Re(ue(le * ae, 90))
      },
      oe = ee => {
        const [Qe, je, , le, Me] = ee;
        return Qe * Me - je * le < 0
      },
      Ke = ee => {
        const Qe = ee * Me,
          je = Math.round(Math.cos(Qe)),
          le = Math.round(Math.sin(Qe));
        return [je, le, 0, -le, je, 0, 0, 0, 1]
      },
      ie = (ee, Qe) => [1, 0, 0, 0, 1, 0, ee, Qe, 1],
      Ae = (ee, Qe) => [ee, 0, 0, 0, Qe, 0, 0, 0, 1],
      we = (ee, Qe) => {
        const je = new Array(9);
        for (let le = 0; le < 3; le++)
          for (let Me = 0; Me < 3; Me++) je[3 * le + Me] = ee[3 * le] * Qe[Me] + ee[3 * le + 1] * Qe[3 + Me] + ee[3 * le + 2] * Qe[6 + Me];
        return je
      },
      fe = (ee, Qe, je, le) => ({
        rotation: Re(ee + (Qe ? -je : je)),
        flip: Qe !== le
      }),
      Ne = ee => ee && ee[ee.length - 1],
      Pe = ee => ee >= 0 && ee < 2 ** 32,
      me = ee => ee >= -(2 ** 31) && ee < 2 ** 31,
      pe = ee => {
        let Qe = 0;
        for (; 0 === ee.readBits(1) && Qe < 32;) Qe++;
        if (Qe >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << Qe) - 1 + ee.readBits(Qe)
      },
      ce = ee => {
        const Qe = pe(ee);
        return 0 === (1 & Qe) ? -(Qe >> 1) : Qe + 1 >> 1
      },
      ve = (ee, Qe, je, le) => {
        for (let Me = Qe; Me < je; Me++) {
          const Qe = Math.floor(Me / 8);
          let ae = ee[Qe];
          const Re = 7 - (7 & Me);
          ae &= ~(1 << Re), ae |= (le & 1 << je - Me - 1) >> je - Me - 1 << Re, ee[Qe] = ae
        }
      },
      Se = ee => ee.constructor === Uint8Array ? ee : ArrayBuffer.isView(ee) ? new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength) : new Uint8Array(ee),
      he = ee => ee.constructor === DataView ? ee : ArrayBuffer.isView(ee) ? new DataView(ee.buffer, ee.byteOffset, ee.byteLength) : new DataView(ee),
      Ge = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const Qe = new Uint8Array(3 * ee.length);
          let je = 0;
          for (let le = 0; le < ee.length; le++) {
            let Me = ee.charCodeAt(le);
            if (Me < 128) Qe[je++] = Me;
            else if (Me < 2048) Qe[je++] = 192 | Me >> 6, Qe[je++] = 128 | 63 & Me;
            else if (Me < 55296 || Me > 57343) Qe[je++] = 224 | Me >> 12, Qe[je++] = 128 | Me >> 6 & 63, Qe[je++] = 128 | 63 & Me;
            else {
              const ae = le + 1 < ee.length ? ee.charCodeAt(le + 1) : 0;
              Me < 56320 && ae >= 56320 && ae <= 57343 ? (Me = 65536 + (Me - 55296 << 10) + (ae - 56320), le++, Qe[je++] = 240 | Me >> 18, Qe[je++] = 128 | Me >> 12 & 63, Qe[je++] = 128 | Me >> 6 & 63, Qe[je++] = 128 | 63 & Me) : (Qe[je++] = 239, Qe[je++] = 191, Qe[je++] = 189)
            }
          }
          return Qe.slice(0, je)
        }
      },
      Fe = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const Qe = ee.trim().toLowerCase();
          if ("utf-8" === Qe || "utf8" === Qe || "unicode-1-1-utf-8" === Qe) this.encoding = "utf-8";
          else if ("utf-16le" === Qe || "utf-16" === Qe) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== Qe) throw new RangeError(`The encoding label provided ('${ee}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(ee) {
          const Qe = ee ? Se(ee) : new Uint8Array(0),
            je = [];
          if ("utf-8" === this.encoding) {
            let ee = Qe.length >= 3 && 239 === Qe[0] && 187 === Qe[1] && 191 === Qe[2] ? 3 : 0;
            for (; ee < Qe.length;) {
              const le = Qe[ee];
              if (le < 128) {
                je.push(le), ee++;
                continue
              }
              let Me, ae;
              if (le >= 194 && le < 224) Me = 1, ae = 31 & le;
              else if (le >= 224 && le < 240) Me = 2, ae = 15 & le;
              else {
                if (!(le >= 240 && le < 245)) {
                  je.push(65533), ee++;
                  continue
                }
                Me = 3, ae = 7 & le
              }
              let Re = 224 === le ? 160 : 240 === le ? 144 : 128,
                ne = 237 === le ? 159 : 244 === le ? 143 : 191,
                Ye = 1;
              for (; Ye <= Me; Ye++) {
                const je = ee + Ye < Qe.length ? Qe[ee + Ye] : 0;
                if (je < Re || je > ne) break;
                ae = ae << 6 | 63 & je, Re = 128, ne = 191
              }
              ee += Ye, Ye <= Me ? je.push(65533) : ae >= 65536 ? (ae -= 65536, je.push(55296 | ae >> 10, 56320 | 1023 & ae)) : je.push(ae)
            }
          } else {
            const ee = "utf-16le" === this.encoding,
              le = ee ? 255 : 254,
              Me = ee ? 254 : 255;
            let ae = Qe.length >= 2 && Qe[0] === le && Qe[1] === Me ? 2 : 0;
            for (; ae + 1 < Qe.length;) {
              const le = ee ? Qe[ae] | Qe[ae + 1] << 8 : Qe[ae] << 8 | Qe[ae + 1];
              if (ae += 2, le >= 55296 && le <= 56319) {
                const Me = ae + 1 < Qe.length ? ee ? Qe[ae] | Qe[ae + 1] << 8 : Qe[ae] << 8 | Qe[ae + 1] : -1;
                Me >= 56320 && Me <= 57343 ? (je.push(le, Me), ae += 2) : je.push(65533)
              } else le >= 56320 && le <= 57343 ? je.push(65533) : je.push(le)
            }
            ae < Qe.length && je.push(65533)
          }
          let le = "";
          for (let Me = 0; Me < je.length; Me += 8192) le += String.fromCharCode(...je.slice(Me, Me + 8192));
          return le
        }
      },
      ge = new Fe,
      te = new Ge,
      Be = ee => {
        for (let Qe = 0; Qe < ee.length; Qe++) {
          if (ee.charCodeAt(Qe) > 255) return !1
        }
        return !0
      },
      ze = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      Le = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      Te = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      Ue = ee => !ee || null == ee.primaries && null == ee.transfer && null == ee.matrix && null == ee.fullRange,
      qe = ee => ee instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && ee instanceof SharedArrayBuffer || ArrayBuffer.isView(ee);
    class Je {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let ee;
        const Qe = new Promise((Qe => {
            let je = !1;
            ee = () => {
              je || (Qe(), this.pending--, je = !0)
            }
          })),
          je = this.currentPromise;
        return this.currentPromise = Qe, this.pending++, await je, ee
      }
    }
    const We = ee => [...ee].map((ee => ee.toString(16).padStart(2, "0"))).join(""),
      Ce = ee => (ee = (ee = (ee = (ee = (ee = ee >> 1 & 1431655765 | (1431655765 & ee) << 1) >> 2 & 858993459 | (858993459 & ee) << 2) >> 4 & 252645135 | (252645135 & ee) << 4) >> 8 & 16711935 | (16711935 & ee) << 8) >> 16 & 65535 | (65535 & ee) << 16) >>> 0,
      ye = (ee, Qe, je) => {
        let le = 0,
          Me = ee.length - 1,
          ae = -1;
        for (; le <= Me;) {
          const Re = le + (Me - le + 1) / 2 | 0;
          je(ee[Re]) <= Qe ? (ae = Re, le = Re + 1) : Me = Re - 1
        }
        return ae
      },
      Ie = () => {
        let ee, Qe;
        return {
          promise: new Promise(((je, le) => {
            ee = je, Qe = le
          })),
          resolve: ee,
          reject: Qe
        }
      },
      He = (ee, Qe) => {
        for (let je = ee.length - 1; je >= 0; je--)
          if (Qe(ee[je])) return je;
        return -1
      },
      se = ee => {
        throw new Error(`Unexpected value: ${ee}`)
      },
      be = (ee, Qe, je) => {
        const le = ee.getUint8(Qe),
          Me = ee.getUint8(Qe + 1),
          ae = ee.getUint8(Qe + 2);
        return je ? le | Me << 8 | ae << 16 : le << 16 | Me << 8 | ae
      },
      de = (ee, Qe, je, le) => {
        je >>>= 0, je &= 16777215, le ? (ee.setUint8(Qe, 255 & je), ee.setUint8(Qe + 1, je >>> 8 & 255), ee.setUint8(Qe + 2, je >>> 16 & 255)) : (ee.setUint8(Qe, je >>> 16 & 255), ee.setUint8(Qe + 1, je >>> 8 & 255), ee.setUint8(Qe + 2, 255 & je))
      },
      ke = (ee, Qe, je, le) => {
        (je = Xe(je, -8388608, 8388607)) < 0 && (je = je + 16777216 & 16777215), de(ee, Qe, je, le)
      },
      Oe = (ee, Qe, je, le) => {
        le ? (ee.setUint32(Qe + 0, je, !0), ee.setInt32(Qe + 4, Math.floor(je / 2 ** 32), !0)) : (ee.setInt32(Qe + 0, Math.floor(je / 2 ** 32), !0), ee.setUint32(Qe + 4, je, !0))
      },
      Xe = (ee, Qe, je) => Math.max(Qe, Math.min(je, ee)),
      xe = (ee, Qe, je) => ee + (Qe - ee) * je,
      Ee = (ee, Qe) => ee - Math.floor(ee / Qe) * Qe,
      Ve = "und",
      ue = (ee, Qe) => Math.round(ee / Qe) * Qe,
      Ze = (ee, Qe) => Math.round(ee * Qe) / Qe,
      De = (ee, Qe) => Math.floor(ee * Qe) / Qe,
      eQ = ee => {
        let Qe = 0;
        for (; ee;) Qe++, ee >>= 1;
        return Qe
      },
      QQ = ee => {
        let Qe = 0;
        for (; 0 !== ee;) ee &= ee - 1, Qe++;
        return Qe
      },
      jQ = /^[a-z]{3}$/,
      lQ = ee => jQ.test(ee),
      MQ = 1e6 * (1 + Number.EPSILON),
      aQ = (ee, Qe) => {
        const je = ee < 0 ? -1 : 1;
        let le = 0,
          Me = 1,
          ae = 1,
          Re = 0,
          ne = ee = Math.abs(ee);
        for (;;) {
          const ee = Math.floor(ne),
            Ye = ee * ae + le,
            re = ee * Re + Me;
          if (re > Qe) return {
            num: je * ae,
            den: Re
          };
          if (le = ae, Me = Re, ae = Ye, Re = re, ne = 1 / (ne - ee), !isFinite(ne)) break
        }
        return {
          num: je * ae,
          den: Re
        }
      };
    class RQ {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(ee) {
        return this.currentPromise = this.currentPromise.then(ee)
      }
    }
    let nQ = null;
    const YQ = () => null !== nQ ? nQ : nQ = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let rQ = null;
    const oQ = () => null !== rQ ? rQ : rQ = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let KQ = null;
    const iQ = () => null !== KQ ? KQ : KQ = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const AQ = ee => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${ee} is not available in this environment.` : `${ee} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      wQ = ee => ee instanceof DOMException && "QuotaExceededError" === ee.name && /reclaimed/i.test(ee.message),
      fQ = (async () => {})().constructor,
      NQ = ee => ee instanceof fQ || ee instanceof Promise || "function" === typeof ee?.then,
      PQ = (ee, Qe) => -1 !== ee ? ee : Qe,
      mQ = function*(ee) {
        for (const Qe in ee) {
          const je = ee[Qe];
          void 0 !== je && (yield {
            key: Qe,
            value: je
          })
        }
      },
      pQ = ee => {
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
      cQ = ee => {
        let Qe = "";
        for (let je = 0; je < ee.length; je++) Qe += String.fromCharCode(ee[je]);
        return btoa(Qe)
      },
      vQ = (ee, Qe) => {
        if (ee.length !== Qe.length) return !1;
        for (let je = 0; je < ee.length; je++)
          if (ee[je] !== Qe[je]) return !1;
        return !0
      },
      SQ = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      hQ = ee => "number" === typeof ee && !Number.isNaN(ee),
      GQ = (ee, Qe) => {
        if (Qe.includes("://")) return Qe;
        if (ee.includes("://")) {
          const Qe = ee.indexOf("?"); - 1 !== Qe && (ee = ee.slice(0, Qe))
        }
        let je;
        if (Qe.startsWith("/")) {
          const le = ee.indexOf("://");
          if (-1 === le) je = Qe;
          else {
            const Me = ee.indexOf("/", le + 3);
            je = -1 === Me ? ee + Qe : ee.slice(0, Me) + Qe
          }
        } else {
          const le = ee.lastIndexOf("/");
          je = -1 === le ? Qe : ee.slice(0, le + 1) + Qe
        }
        let le = "";
        const Me = je.indexOf("://");
        if (-1 !== Me) {
          const ee = je.indexOf("/", Me + 3); - 1 !== ee && (le = je.slice(0, ee), je = je.slice(ee))
        }
        const ae = je.split("/"),
          Re = [];
        for (const ne of ae) ".." === ne ? Re.pop() : "." !== ne && Re.push(ne);
        return le + Re.join("/")
      },
      FQ = (ee, Qe) => {
        let je = -1,
          le = 1 / 0;
        for (let Me = 0; Me < ee.length; Me++) {
          const ae = Qe(ee[Me]);
          ae < le && (le = ae, je = Me)
        }
        return je
      },
      gQ = (ee, Qe) => {
        let je = -1,
          le = -1 / 0;
        for (let Me = 0; Me < ee.length; Me++) {
          const ae = Qe(ee[Me]);
          ae > le && (le = ae, je = Me)
        }
        return je
      },
      tQ = ee => {
        le(Number.isInteger(ee.num)), le(Number.isInteger(ee.den)), le(0 !== ee.den);
        let Qe = Math.abs(ee.num),
          je = Math.abs(ee.den);
        for (; 0 !== je;) {
          const ee = Qe % je;
          Qe = je, je = ee
        }
        const Me = Qe || 1;
        return {
          num: ee.num / Me,
          den: ee.den / Me
        }
      },
      BQ = (ee, Qe) => {
        if ("object" !== typeof ee || !ee) throw new TypeError(`${Qe} must be an object.`);
        if (!Number.isInteger(ee.left) || ee.left < 0) throw new TypeError(`${Qe}.left must be a non-negative integer.`);
        if (!Number.isInteger(ee.top) || ee.top < 0) throw new TypeError(`${Qe}.top must be a non-negative integer.`);
        if (!Number.isInteger(ee.width) || ee.width < 0) throw new TypeError(`${Qe}.width must be a non-negative integer.`);
        if (!Number.isInteger(ee.height) || ee.height < 0) throw new TypeError(`${Qe}.height must be a non-negative integer.`)
      };
    let zQ, LQ = 1;
    const TQ = new Map,
      UQ = new Map,
      qQ = () => "undefined" === typeof window,
      JQ = () => {
        const ee = new Map,
          Qe = new Map;
        self.onmessage = je => {
          const le = je.data;
          switch (le.type) {
            case "set-timeout": {
              const Qe = setTimeout((() => {
                ee.delete(le.timerId), self.postMessage({
                  type: "fire",
                  timerId: le.timerId
                })
              }), le.delay);
              ee.set(le.timerId, Qe)
            }
            break;
            case "set-interval": {
              const ee = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: le.timerId
                })
              }), le.delay);
              Qe.set(le.timerId, ee)
            }
            break;
            case "clear-timeout": {
              const Qe = ee.get(le.timerId);
              void 0 !== Qe && (clearTimeout(Qe), ee.delete(le.timerId))
            }
            break;
            case "clear-interval": {
              const ee = Qe.get(le.timerId);
              void 0 !== ee && (clearInterval(ee), Qe.delete(le.timerId))
            }
          }
        }
      },
      WQ = () => {
        if (zQ) return zQ;
        const ee = `(${JQ.toString()})();`,
          Qe = URL.createObjectURL(new Blob([ee], {
            type: "text/javascript"
          }));
        return zQ = new Worker(Qe), URL.revokeObjectURL(Qe), zQ.onmessage = ee => {
          const Qe = ee.data,
            je = TQ.get(Qe.timerId);
          if (je) return TQ.delete(Qe.timerId), void je();
          const le = UQ.get(Qe.timerId);
          le && le()
        }, zQ
      },
      CQ = (ee, Qe) => {
        if (qQ()) return {
          id: setInterval(ee, Qe)
        };
        const je = LQ++;
        return UQ.set(je, (() => {
          ee()
        })), WQ().postMessage({
          type: "set-interval",
          timerId: je,
          delay: Qe
        }), {
          id: je
        }
      },
      yQ = ee => {
        qQ() ? clearInterval(ee.id) : (le("number" === typeof ee.id), UQ.delete(ee.id), WQ().postMessage({
          type: "clear-interval",
          timerId: ee.id
        }))
      },
      IQ = ee => new Promise((Qe => setTimeout(Qe, ee))),
      HQ = ee => Array.isArray(ee) ? ee : [ee];
    class sQ {
      constructor() {
        this._listeners = new Map
      }
      on(ee, Qe, je) {
        this._listeners.has(ee) || this._listeners.set(ee, new Set);
        const le = {
          pK: Qe,
          once: je?.once ?? !1
        };
        return this._listeners.get(ee).add(le), () => {
          this._listeners.get(ee)?.delete(le)
        }
      }
      _emit() {
        for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
        const [le, Me] = Qe, ae = this._listeners.get(le);
        if (ae)
          for (const ne of ae) {
            try {
              ne.pK(Me)
            } catch (Re) {
              console.error(Re)
            }
            ne.once && ae.delete(ne)
          }
      }
    }
    const bQ = ee => null !== ee && "object" === typeof ee && Object.getPrototypeOf(ee) === Object.prototype && Object.values(ee).every((ee => "string" === typeof ee))
  },
  44030: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Wj,
      h: () => Cj,
      j: () => Jj,
      k: () => Uj,
      n: () => Ij
    });
    var le = je(44036),
      Me = je(44046);
    var ae;
    ! function(ee) {
      ee[ee.FrameCount = 1] = "FrameCount", ee[ee.FileSize = 2] = "FileSize", ee[ee.Toc = 4] = "Toc"
    }(ae || (ae = {}));
    var Re = je(44056),
      ne = je(44017);
    class Ye {
      constructor(ee, Qe, je, le, Me) {
        this.bytes = ee, this.view = Qe, this.offset = je, this.start = le, this.end = Me, this.bufferPos = le - je
      }
      static tempFromBytes(ee) {
        return new Ye(ee, (0, ne.sd)(ee), 0, 0, ee.length)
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
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - ee;
        if (ee < this.start || ee + Qe > this.end) throw new RangeError("Slicing outside of original slice.");
        return new Ye(this.bytes, this.view, this.offset, ee, ee + Qe)
      }
    }
    const re = (ee, Qe) => {
        if (ee.filePos < ee.start || ee.filePos + Qe > ee.end) throw new RangeError(`Tried reading [${ee.filePos}, ${ee.filePos+Qe}), but slice is [${ee.start}, ${ee.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      oe = (ee, Qe) => {
        re(ee, Qe);
        const je = ee.bytes.subarray(ee.bufferPos, ee.bufferPos + Qe);
        return ee.bufferPos += Qe, je
      };
    var Ke, ie;
    ! function(ee) {
      ee[ee.Unsynchronisation = 128] = "Unsynchronisation", ee[ee.ExtendedHeader = 64] = "ExtendedHeader", ee[ee.ExperimentalIndicator = 32] = "ExperimentalIndicator", ee[ee.Footer = 16] = "Footer"
    }(Ke || (Ke = {})),
    function(ee) {
      ee[ee.ISO_8859_1 = 0] = "ISO_8859_1", ee[ee.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", ee[ee.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", ee[ee.UTF_8 = 3] = "UTF_8"
    }(ie || (ie = {}));
    var Ae = je(44022);
    class we {
      constructor(ee) {
        this.mutex = new ne.c, this.trackTimestampInfo = new WeakMap, this.output = ee
      }
      onTrackClose(ee) {}
      validateTimestamp(ee, Qe, je) {
        let le = this.trackTimestampInfo.get(ee);
        if (le) {
          if (je && (le.maxTimestampBeforeLastKeyPacket = le.maxTimestamp), null !== le.maxTimestampBeforeLastKeyPacket && Qe < le.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${Qe}s, but largest timestamp is ${le.maxTimestampBeforeLastKeyPacket}s.`);
          le.maxTimestamp = Math.max(le.maxTimestamp, Qe)
        } else {
          if (!je) throw new Error("First packet must be a key packet.");
          le = {
            maxTimestamp: Qe,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(ee, le)
        }
      }
    }
    var fe = je(44053),
      Ne = je(44040);
    var Pe = je(44073),
      me = je(44064);
    class pe {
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
        for (let Qe = 0; Qe < ee.length; Qe++) this.helperView.setUint8(Qe % 8, ee.charCodeAt(Qe)), Qe % 8 === 7 && this.writer.write(this.helper);
        ee.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, ee.length % 8))
      }
      writeBox(ee) {
        if (this.offsets.set(ee, this.writer.getPos()), ee.contents && !ee.children) this.writeBoxHeader(ee, ee.size ?? ee.contents.byteLength + 8), this.writer.write(ee.contents);
        else {
          const Qe = this.writer.getPos();
          if (this.writeBoxHeader(ee, 0), ee.contents && this.writer.write(ee.contents), ee.children)
            for (const Me of ee.children) Me && this.writeBox(Me);
          const je = this.writer.getPos(),
            le = ee.size ?? je - Qe;
          this.writer.seek(Qe), this.writeBoxHeader(ee, le), this.writer.seek(je)
        }
      }
      writeBoxHeader(ee, Qe) {
        this.writeU32(ee.largeSize ? 1 : Qe), this.writeAscii(ee.type), ee.largeSize && this.writeU64(Qe)
      }
      measureBoxHeader(ee) {
        return 8 + (ee.largeSize ? 8 : 0)
      }
      patchBox(ee) {
        const Qe = this.offsets.get(ee);
        (0, ne.M)(void 0 !== Qe);
        const je = this.writer.getPos();
        this.writer.seek(Qe), this.writeBox(ee), this.writer.seek(je)
      }
      measureBox(ee) {
        if (ee.contents && !ee.children) {
          return this.measureBoxHeader(ee) + ee.contents.byteLength
        } {
          let Qe = this.measureBoxHeader(ee);
          if (ee.contents && (Qe += ee.contents.byteLength), ee.children)
            for (const je of ee.children) je && (Qe += this.measureBox(je));
          return Qe
        }
      }
    }
    const ce = new Uint8Array(8),
      ve = new DataView(ce.buffer),
      Se = ee => [(ee % 256 + 256) % 256],
      he = ee => (ve.setUint16(0, ee, !1), [ce[0], ce[1]]),
      Ge = ee => (ve.setInt16(0, ee, !1), [ce[0], ce[1]]),
      Fe = ee => (ve.setUint32(0, ee, !1), [ce[1], ce[2], ce[3]]),
      ge = ee => (ve.setUint32(0, ee, !1), [ce[0], ce[1], ce[2], ce[3]]),
      te = ee => (ve.setInt32(0, ee, !1), [ce[0], ce[1], ce[2], ce[3]]),
      Be = ee => (ve.setUint32(0, Math.floor(ee / 2 ** 32), !1), ve.setUint32(4, ee, !1), [ce[0], ce[1], ce[2], ce[3], ce[4], ce[5], ce[6], ce[7]]),
      ze = ee => (ve.setInt32(0, Math.floor(ee / 2 ** 32), !1), ve.setUint32(4, ee, !1), [ce[0], ce[1], ce[2], ce[3], ce[4], ce[5], ce[6], ce[7]]),
      Le = ee => (ve.setInt16(0, 256 * ee, !1), [ce[0], ce[1]]),
      Te = ee => (ve.setInt32(0, 65536 * ee, !1), [ce[0], ce[1], ce[2], ce[3]]),
      Ue = ee => (ve.setInt32(0, 2 ** 30 * ee, !1), [ce[0], ce[1], ce[2], ce[3]]),
      qe = (ee, Qe) => {
        const je = [];
        let le = ee;
        do {
          let ee = 127 & le;
          le >>= 7, je.length > 0 && (ee |= 128), je.push(ee), void 0 !== Qe && Qe--
        } while (le > 0 || Qe);
        return je.reverse()
      },
      Je = function(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const je = Array(ee.length).fill(null).map(((Qe, je) => ee.charCodeAt(je)));
        return Qe && je.push(0), je
      },
      We = ee => [Te(ee[0]), Te(ee[1]), Ue(ee[2]), Te(ee[3]), Te(ee[4]), Ue(ee[5]), Te(ee[6]), Te(ee[7]), Ue(ee[8])],
      Ce = (ee, Qe, je) => ({
        type: ee,
        contents: Qe && new Uint8Array(Qe.flat(10)),
        children: je
      }),
      ye = (ee, Qe, je, le, Me) => Ce(ee, [Se(Qe), Fe(je), le ?? []], Me),
      Ie = () => Ce("styp", [Je("iso5"), ge(0), Je("iso5"), Je("iso6"), Je("mp41"), Je("cmfc"), Je("dash")]),
      He = (ee, Qe) => {
        const je = Math.max(0, ee.minWrittenTimestamp);
        let le = Math.max(0, ee.maxWrittenEndTimestamp - je);
        return Number.isFinite(le) || (le = 0), ye("sidx", 1, 0, [ge(1), ge(oj), Be(ij(je, oj)), Be(0), he(0), he(1), ge(2147483647 & Qe), ge(ij(le, oj)), ge(0)])
      },
      se = ee => ({
        type: "mdat",
        largeSize: ee
      }),
      be = ee => Ce("moov", void 0, [de(ee.creationTime, ee.trackDatas), ...ee.trackDatas.map((Qe => ke(Qe, ee.creationTime))), ee.isFragmented ? LQ(ee.trackDatas) : null, OQ(ee)]),
      de = (ee, Qe) => {
        const je = Math.max(0, ...Qe.map((ee => Math.max(0, ij(Aj(ee), oj) + ij(ee.startTimestampOffset ?? 0, oj))))),
          le = Math.max(0, ...Qe.map((ee => ee.track.id))) + 1,
          Me = !(0, ne.Zb)(ee) || !(0, ne.Zb)(je),
          ae = Me ? Be : ge;
        return ye("mvhd", +Me, 0, [ae(ee), ae(ee), ge(oj), ae(je), Te(1), Le(1), Array(10).fill(0), We(ne.n), Array(24).fill(0), ge(le)])
      },
      ke = (ee, Qe) => {
        const je = Kj(ee),
          le = null !== ee.startTimestampOffset && 0 !== ee.startTimestampOffset;
        return Ce("trak", void 0, [Oe(ee, Qe), le ? Xe(ee) : null, xe(ee, Qe), void 0 !== je.name ? Ce("udta", void 0, [Ce("name", [...ne.ld.encode(je.name)])]) : null])
      },
      Oe = (ee, Qe) => {
        const je = Math.max(0, ij(Aj(ee), oj) + ij(ee.startTimestampOffset ?? 0, oj)),
          le = !(0, ne.Zb)(Qe) || !(0, ne.Zb)(je),
          Me = le ? Be : ge;
        let ae;
        if ("video" === ee.type && ee.track.metadata.transformationMatrix) ae = ee.track.metadata.transformationMatrix;
        else if ("video" === ee.type) {
          const {
            rotation: Qe,
            flip: je
          } = ee.track.metadata, le = (0, ne.uc)((0, ne.Mc)(Qe ?? 0), (0, ne.Tc)(je ? -1 : 1, 1));
          ae = (0, ne.X)(le, ee.info.width, ee.info.height)
        } else ae = ne.n;
        let Re = 2;
        !1 !== ee.track.metadata.disposition?.default && (Re |= 1);
        const Ye = "video" === ee.type ? 0 : "audio" === ee.type ? 1 : "subtitle" === ee.type ? 2 : (0, ne.K)(ee);
        return ye("tkhd", +le, Re, [Me(Qe), Me(Qe), ge(ee.track.id), ge(0), Me(je), Array(8).fill(0), he(0), he(Ye), Le("audio" === ee.type ? 1 : 0), he(0), We(ae), Te("video" === ee.type ? ee.info.width : 0), Te("video" === ee.type ? ee.info.height : 0)])
      },
      Xe = ee => {
        const Qe = ee.startTimestampOffset;
        if ((0, ne.M)(null !== Qe), Qe > 0) {
          const je = ij(Qe, oj),
            le = ij(Aj(ee), oj),
            Me = !(0, ne.Zb)(je) || !(0, ne.Zb)(le),
            ae = Me ? Be : ge,
            Re = Me ? ze : te;
          return Ce("edts", void 0, [ye("elst", Me ? 1 : 0, 0, [ge(2), ae(je), Re(-1), Te(1), ae(le), Re(0), Te(1)])])
        } {
          const je = ij(-Qe, ee.timescale),
            le = Math.max(0, ij(Aj(ee), oj) + ij(Qe, oj)),
            Me = !(0, ne.Rb)(je) || !(0, ne.Zb)(le),
            ae = Me ? Be : ge,
            Re = Me ? ze : te;
          return Ce("edts", void 0, [ye("elst", Me ? 1 : 0, 0, [ge(1), ae(le), Re(je), Te(1)])])
        }
      },
      xe = (ee, Qe) => Ce("mdia", void 0, [Ee(ee, Qe), Ze(!0, Ve[ee.type], ue[ee.type]), De(ee)]),
      Ee = (ee, Qe) => {
        const je = ij(Aj(ee), ee.timescale),
          le = !(0, ne.Zb)(Qe) || !(0, ne.Zb)(je),
          Me = le ? Be : ge;
        return ye("mdhd", +le, 0, [Me(Qe), Me(Qe), ge(ee.timescale), Me(je), he(Rj(ee.track.metadata.languageCode ?? ne.D)), he(0)])
      },
      Ve = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      ue = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      Ze = function(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return ye("hdlr", 0, 0, [ee ? Je("mhlr") : ge(0), Je(Qe), Je(le), ge(0), ge(0), Je(je, !0)])
      },
      De = ee => Ce("minf", void 0, [eQ[ee.type](), QQ(), MQ(ee)]),
      eQ = {
        video: () => ye("vmhd", 0, 1, [he(0), he(0), he(0), he(0)]),
        audio: () => ye("smhd", 0, 0, [he(0), he(0)]),
        subtitle: () => ye("nmhd", 0, 0)
      },
      QQ = () => Ce("dinf", void 0, [jQ()]),
      jQ = () => ye("dref", 0, 0, [ge(1)], [lQ()]),
      lQ = () => ye("url ", 0, 1),
      MQ = ee => {
        const Qe = ee.compositionTimeOffsetTable.length > 1 || ee.compositionTimeOffsetTable.some((ee => 0 !== ee.sampleCompositionTimeOffset));
        return Ce("stbl", void 0, [aQ(ee), hQ(ee), Qe ? BQ(ee) : null, Qe ? zQ(ee) : null, FQ(ee), gQ(ee), tQ(ee), GQ(ee)])
      },
      aQ = ee => {
        let Qe;
        if ("video" === ee.type) Qe = RQ(ej(ee.track.source._codec, ee.info.decoderConfig.codec), ee);
        else if ("audio" === ee.type) {
          const je = jj(ee.track.source._codec, ee.info.decoderConfig.codec, ee.muxer.isQuickTime);
          (0, ne.M)(je), Qe = KQ(je, ee)
        } else "subtitle" === ee.type && (Qe = SQ(Mj[ee.track.source._codec], ee));
        return (0, ne.M)(Qe), ye("stsd", 0, 0, [ge(1)], [Qe])
      },
      RQ = (ee, Qe) => Ce(ee, [Array(6).fill(0), he(1), he(0), he(0), Array(12).fill(0), he(Qe.info.width), he(Qe.info.height), ge(4718592), ge(4718592), ge(0), he(1), Se(me.c.length), Je(me.c), Array(31 - me.c.length).fill(0), he(Qe.info.hasAlphaChannel ? 32 : 24), Ge(65535)], [Qj[Qe.track.source._codec]?.(Qe) ?? null, YQ(Qe), (0, ne.hb)(Qe.info.decoderConfig.colorSpace) ? null : rQ(Qe), nQ(Qe)]),
      nQ = ee => 0 === ee.avgBitrate && 0 === ee.maxBitrate ? null : Ce("btrt", [ge(0), ge(ee.maxBitrate), ge(ee.avgBitrate)]),
      YQ = ee => ee.info.pixelAspectRatio.num === ee.info.pixelAspectRatio.den ? null : Ce("pasp", [ge(ee.info.pixelAspectRatio.num), ge(ee.info.pixelAspectRatio.den)]),
      rQ = ee => {
        const Qe = ee.info.decoderConfig.colorSpace;
        return Ce("colr", [Je(ee.muxer.isQuickTime ? "nclc" : "nclx"), he(null != Qe?.primaries ? ne.f[Qe.primaries] : 2), he(null != Qe?.transfer ? ne.y[Qe.transfer] : 2), he(null != Qe?.matrix ? ne.p[Qe.matrix] : 2), ee.muxer.isQuickTime ? [] : Se((Qe?.fullRange ? 1 : 0) << 7)])
      },
      oQ = ee => {
        if (!ee.info.decoderConfig) return null;
        const Qe = ee.info.decoderConfig,
          je = Qe.codec.split("."),
          le = Number(je[1]),
          Me = Number(je[2]),
          ae = (Number(je[3]) << 4) + ((je[4] ? Number(je[4]) : 1) << 1) + (je[8] ? Number(je[8]) : Number(Qe.colorSpace?.fullRange ?? 0)),
          Re = je[5] ? Number(je[5]) : Qe.colorSpace?.primaries ? ne.f[Qe.colorSpace.primaries] : 1,
          Ye = je[6] ? Number(je[6]) : Qe.colorSpace?.transfer ? ne.y[Qe.colorSpace.transfer] : 1,
          re = je[7] ? Number(je[7]) : Qe.colorSpace?.matrix ? ne.p[Qe.colorSpace.matrix] : 1;
        return ye("vpcC", 1, 0, [Se(le), Se(Me), Se(ae), Se(Re), Se(Ye), Se(re), he(0)])
      },
      KQ = (ee, Qe) => {
        let je, le = 0,
          ae = 16;
        const Re = Me.j.includes(Qe.track.source._codec);
        if (Re) {
          const ee = Qe.track.source._codec,
            {
              sampleSize: je
            } = (0, Me.S)(ee);
          ae = 8 * je, ae > 16 && (le = 1)
        }
        if (Qe.muxer.isQuickTime && (le = 1), 0 === le) je = [Array(6).fill(0), he(1), he(le), he(0), ge(0), he(Qe.info.numberOfChannels), he(ae), he(0), he(0), he(Qe.info.sampleRate < 65536 ? Qe.info.sampleRate : 0), he(0)];
        else {
          const ee = Re ? 0 : -2;
          je = [Array(6).fill(0), he(1), he(le), he(0), ge(0), he(Qe.info.numberOfChannels), he(Math.min(ae, 16)), Ge(ee), he(0), he(Qe.info.sampleRate < 65536 ? Qe.info.sampleRate : 0), he(0), Re ? [ge(1), ge(ae / 8), ge(Qe.info.numberOfChannels * ae / 8)] : [ge(0), ge(0), ge(0)], ge(2)]
        }
        return Ce(ee, je, [lj(Qe.track.source._codec, Qe.muxer.isQuickTime)?.(Qe) ?? null, nQ(Qe)])
      },
      iQ = ee => {
        let Qe;
        switch (ee.track.source._codec) {
          case "aac":
            Qe = 64;
            break;
          case "mp3":
            Qe = 107;
            break;
          case "vorbis":
            Qe = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${ee.track.source._codec}`)
        }
        let je = [...Se(Qe), ...Se(21), ...Fe(0), ...ge(ee.maxBitrate), ...ge(ee.avgBitrate)];
        if (ee.info.decoderConfig.description) {
          const Qe = (0, ne.vd)(ee.info.decoderConfig.description);
          je = [...je, ...Se(5), ...qe(Qe.byteLength), ...Qe]
        }
        return je = [...he(1), ...Se(0), ...Se(4), ...qe(je.length), ...je, ...Se(6), ...Se(1), ...Se(2)], je = [...Se(3), ...qe(je.length), ...je], ye("esds", 0, 0, je)
      },
      AQ = ee => Ce("wave", void 0, [wQ(ee), fQ(ee), Ce("\0\0\0\0")]),
      wQ = ee => Ce("frma", [Je(jj(ee.track.source._codec, ee.info.decoderConfig.codec, ee.muxer.isQuickTime))]),
      fQ = ee => {
        const {
          littleEndian: Qe
        } = (0, Me.S)(ee.track.source._codec);
        return Ce("enda", [he(+Qe)])
      },
      NQ = ee => {
        let Qe = ee.info.numberOfChannels,
          je = 3840,
          le = ee.info.sampleRate,
          Me = 0,
          ae = 0,
          Re = new Uint8Array(0);
        const Ye = ee.info.decoderConfig?.description;
        if (Ye) {
          (0, ne.M)(Ye.byteLength >= 18);
          const ee = (0, ne.vd)(Ye),
            re = (0, fe.eb)(ee);
          Qe = re.outputChannelCount, je = re.preSkip, le = re.inputSampleRate, Me = re.outputGain, ae = re.channelMappingFamily, re.channelMappingTable && (Re = re.channelMappingTable)
        }
        return Ce("dOps", [Se(0), Se(Qe), he(je), ge(le), Ge(Me), Se(ae), ...Re])
      },
      PQ = ee => {
        const Qe = ee.info.decoderConfig?.description;
        (0, ne.M)(Qe);
        const je = (0, ne.vd)(Qe);
        return ye("dfLa", 0, 0, [...je.subarray(4)])
      },
      mQ = ee => {
        const {
          littleEndian: Qe,
          sampleSize: je
        } = (0, Me.S)(ee.track.source._codec);
        return ye("pcmC", 0, 0, [Se(+Qe), Se(8 * je)])
      },
      pQ = ee => {
        (0, ne.M)(ee.info.primingPacket);
        const Qe = (0, fe.X)(ee.info.primingPacket.data);
        if (!Qe) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const je = new Uint8Array(3),
          le = new Ne.d(je);
        return le.writeBits(2, Qe.fscod), le.writeBits(5, Qe.bsid), le.writeBits(3, Qe.bsmod), le.writeBits(3, Qe.acmod), le.writeBits(1, Qe.lfeon), le.writeBits(5, Qe.bitRateCode), le.writeBits(5, 0), Ce("dac3", [...je])
      },
      cQ = ee => {
        (0, ne.M)(ee.info.primingPacket);
        const Qe = (0, fe.bb)(ee.info.primingPacket.data);
        if (!Qe) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let je = 16;
        for (const Re of Qe.substreams) je += 23, Re.numDepSub > 0 ? je += 9 : je += 1;
        const le = Math.ceil(je / 8),
          Me = new Uint8Array(le),
          ae = new Ne.d(Me);
        ae.writeBits(13, Qe.dataRate), ae.writeBits(3, Qe.substreams.length - 1);
        for (const Re of Qe.substreams) ae.writeBits(2, Re.fscod), ae.writeBits(5, Re.bsid), ae.writeBits(1, 0), ae.writeBits(1, 0), ae.writeBits(3, Re.bsmod), ae.writeBits(3, Re.acmod), ae.writeBits(1, Re.lfeon), ae.writeBits(3, 0), ae.writeBits(4, Re.numDepSub), Re.numDepSub > 0 ? ae.writeBits(9, Re.chanLoc) : ae.writeBits(1, 0);
        return Ce("dec3", [...Me])
      },
      vQ = ee => {
        (0, ne.M)(ee.info.primingPacket);
        const Qe = (0, fe.Z)(ee.info.primingPacket.data);
        if (!Qe) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return Ce("ddts", [...(0, fe.v)(Qe)])
      },
      SQ = (ee, Qe) => Ce(ee, [Array(6).fill(0), he(1)], [aj[Qe.track.source._codec](Qe), nQ(Qe)]),
      hQ = ee => ye("stts", 0, 0, [ge(ee.timeToSampleTable.length), ee.timeToSampleTable.map((ee => [ge(ee.sampleCount), ge(ee.sampleDelta)]))]),
      GQ = ee => {
        if (ee.samples.every((ee => "key" === ee.type))) return null;
        const Qe = [...ee.samples.entries()].filter((ee => {
          let [, Qe] = ee;
          return "key" === Qe.type
        }));
        return ye("stss", 0, 0, [ge(Qe.length), Qe.map((ee => {
          let [Qe] = ee;
          return ge(Qe + 1)
        }))])
      },
      FQ = ee => ye("stsc", 0, 0, [ge(ee.compactlyCodedChunkTable.length), ee.compactlyCodedChunkTable.map((ee => [ge(ee.firstChunk), ge(ee.samplesPerChunk), ge(1)]))]),
      gQ = ee => {
        if ("audio" === ee.type && ee.info.requiresPcmTransformation) {
          const {
            sampleSize: Qe
          } = (0, Me.S)(ee.track.source._codec);
          return ye("stsz", 0, 0, [ge(Qe * ee.info.numberOfChannels), ge(ee.samples.reduce(((Qe, je) => Qe + ij(je.duration, ee.timescale)), 0))])
        }
        return ye("stsz", 0, 0, [ge(0), ge(ee.samples.length), ee.samples.map((ee => ge(ee.size)))])
      },
      tQ = ee => ee.finalizedChunks.length > 0 && (0, ne.ic)(ee.finalizedChunks).offset >= 2 ** 32 ? ye("co64", 0, 0, [ge(ee.finalizedChunks.length), ee.finalizedChunks.map((ee => Be(ee.offset)))]) : ye("stco", 0, 0, [ge(ee.finalizedChunks.length), ee.finalizedChunks.map((ee => ge(ee.offset)))]),
      BQ = ee => ye("ctts", 1, 0, [ge(ee.compositionTimeOffsetTable.length), ee.compositionTimeOffsetTable.map((ee => [ge(ee.sampleCount), te(ee.sampleCompositionTimeOffset)]))]),
      zQ = ee => {
        let Qe = 1 / 0,
          je = -1 / 0,
          le = 1 / 0,
          Me = -1 / 0;
        (0, ne.M)(ee.compositionTimeOffsetTable.length > 0), (0, ne.M)(ee.samples.length > 0);
        for (let Re = 0; Re < ee.compositionTimeOffsetTable.length; Re++) {
          const le = ee.compositionTimeOffsetTable[Re];
          Qe = Math.min(Qe, le.sampleCompositionTimeOffset), je = Math.max(je, le.sampleCompositionTimeOffset)
        }
        for (let Re = 0; Re < ee.samples.length; Re++) {
          const Qe = ee.samples[Re];
          le = Math.min(le, ij(Qe.timestamp, ee.timescale)), Me = Math.max(Me, ij(Qe.timestamp + Qe.duration, ee.timescale))
        }
        const ae = Math.max(-Qe, 0);
        return Me >= 2 ** 31 ? null : ye("cslg", 0, 0, [te(ae), te(Qe), te(je), te(le), te(Me)])
      },
      LQ = ee => Ce("mvex", void 0, ee.map(TQ)),
      TQ = ee => ye("trex", 0, 0, [ge(ee.track.id), ge(1), ge(0), ge(0), ge(0)]),
      UQ = (ee, Qe) => Ce("moof", void 0, [qQ(ee), ...Qe.map(WQ)]),
      qQ = ee => ye("mfhd", 0, 0, [ge(ee)]),
      JQ = ee => {
        let Qe = 0,
          je = 0;
        const le = "delta" === ee.type;
        return je |= +le, Qe |= le ? 1 : 2, Qe << 24 | je << 16
      },
      WQ = ee => Ce("traf", void 0, [CQ(ee), yQ(ee), IQ(ee)]),
      CQ = ee => {
        (0, ne.M)(ee.currentChunk);
        let Qe = 0;
        Qe |= 8, Qe |= 16, Qe |= 32, Qe |= 131072;
        const je = ee.currentChunk.samples[1] ?? ee.currentChunk.samples[0],
          le = {
            duration: je.timescaleUnitsToNextSample,
            size: je.size,
            flags: JQ(je)
          };
        return ye("tfhd", 0, 131128, [ge(ee.track.id), ge(le.duration), ge(le.size), ge(le.flags)])
      },
      yQ = ee => ((0, ne.M)(ee.currentChunk), ye("tfdt", 1, 0, [Be(ij(ee.currentChunk.startTimestamp, ee.timescale))])),
      IQ = ee => {
        (0, ne.M)(ee.currentChunk);
        const Qe = ee.currentChunk.samples.map((ee => ee.timescaleUnitsToNextSample)),
          je = ee.currentChunk.samples.map((ee => ee.size)),
          le = ee.currentChunk.samples.map(JQ),
          Me = ee.currentChunk.samples.map((Qe => ij(Qe.timestamp - Qe.decodeTimestamp, ee.timescale))),
          ae = new Set(Qe),
          Re = new Set(je),
          Ye = new Set(le),
          re = new Set(Me),
          oe = 2 === Ye.size && le[0] !== le[1],
          Ke = ae.size > 1,
          ie = Re.size > 1,
          Ae = !oe && Ye.size > 1,
          we = re.size > 1 || [...re].some((ee => 0 !== ee));
        let fe = 0;
        return fe |= 1, fe |= 4 * +oe, fe |= 256 * +Ke, fe |= 512 * +ie, fe |= 1024 * +Ae, fe |= 2048 * +we, ye("trun", 1, fe, [ge(ee.currentChunk.samples.length), ge(ee.currentChunk.offset - ee.currentChunk.moofOffset || 0), oe ? ge(le[0]) : [], ee.currentChunk.samples.map(((ee, ae) => [Ke ? ge(Qe[ae]) : [], ie ? ge(je[ae]) : [], Ae ? ge(le[ae]) : [], we ? te(Me[ae]) : []]))])
      },
      HQ = ee => ye("tfra", 1, 0, [ge(ee.track.id), ge(63), ge(ee.finalizedChunks.length), ee.finalizedChunks.map((Qe => [Be(ij(Qe.samples[0].timestamp, ee.timescale)), Be(Qe.moofOffset), ge(Qe.trafIndex + 1), ge(1), ge(1)]))]),
      sQ = () => ye("mfro", 0, 0, [ge(0)]),
      bQ = () => Ce("vtte"),
      dQ = (ee, Qe, je, le, Me) => Ce("vttc", void 0, [null !== Me ? Ce("vsid", [te(Me)]) : null, null !== je ? Ce("iden", [...ne.ld.encode(je)]) : null, null !== Qe ? Ce("ctim", [...ne.ld.encode((0, Pe.c)(Qe))]) : null, null !== le ? Ce("sttg", [...ne.ld.encode(le)]) : null, Ce("payl", [...ne.ld.encode(ee)])]),
      kQ = ee => Ce("vtta", [...ne.ld.encode(ee)]),
      OQ = ee => {
        const Qe = [],
          je = ee.format._options.metadataFormat ?? "auto",
          le = ee.output._metadataTags;
        if ("mdir" === je || "auto" === je && !ee.isQuickTime) {
          const ee = uQ(le);
          ee && Qe.push(ee)
        } else if ("mdta" === je) {
          const ee = ZQ(le);
          ee && Qe.push(ee)
        } else("udta" === je || "auto" === je && ee.isQuickTime) && XQ(Qe, ee.output._metadataTags);
        return 0 === Qe.length ? null : Ce("udta", void 0, Qe)
      },
      XQ = (ee, Qe) => {
        for (const {
            key: je,
            value: le
          }
          of(0, ne.fc)(Qe)) switch (je) {
          case "title":
            ee.push(xQ("\xa9nam", le));
            break;
          case "description":
            ee.push(xQ("\xa9des", le));
            break;
          case "artist":
            ee.push(xQ("\xa9ART", le));
            break;
          case "album":
            ee.push(xQ("\xa9alb", le));
            break;
          case "albumArtist":
            ee.push(xQ("albr", le));
            break;
          case "genre":
            ee.push(xQ("\xa9gen", le));
            break;
          case "date":
            ee.push(xQ("\xa9day", le.toISOString().slice(0, 10)));
            break;
          case "comment":
            ee.push(xQ("\xa9cmt", le));
            break;
          case "lyrics":
            ee.push(xQ("\xa9lyr", le));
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
            (0, ne.K)(je)
        }
        if (Qe.raw)
          for (const je in Qe.raw) {
            const le = Qe.raw[je];
            null == le || 4 !== je.length || ee.some((ee => ee.type === je)) || ("string" === typeof le ? ee.push(xQ(je, le)) : le instanceof Uint8Array && ee.push(Ce(je, Array.from(le))))
          }
      },
      xQ = (ee, Qe) => {
        const je = ne.ld.encode(Qe);
        return Ce(ee, [he(je.length), he(Rj("und")), Array.from(je)])
      },
      EQ = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      VQ = (ee, Qe) => {
        const je = [];
        for (const {
            key: le,
            value: Me
          }
          of(0, ne.fc)(ee)) switch (le) {
          case "title":
            je.push({
              key: Qe ? "title" : "\xa9nam",
              value: DQ(Me)
            });
            break;
          case "description":
            je.push({
              key: Qe ? "description" : "\xa9des",
              value: DQ(Me)
            });
            break;
          case "artist":
            je.push({
              key: Qe ? "artist" : "\xa9ART",
              value: DQ(Me)
            });
            break;
          case "album":
            je.push({
              key: Qe ? "album" : "\xa9alb",
              value: DQ(Me)
            });
            break;
          case "albumArtist":
            je.push({
              key: Qe ? "album_artist" : "aART",
              value: DQ(Me)
            });
            break;
          case "comment":
            je.push({
              key: Qe ? "comment" : "\xa9cmt",
              value: DQ(Me)
            });
            break;
          case "genre":
            je.push({
              key: Qe ? "genre" : "\xa9gen",
              value: DQ(Me)
            });
            break;
          case "beatsPerMinute":
            Qe || je.push({
              key: "tmpo",
              value: Ce("data", [ge(21), ge(0), he(Me)])
            });
            break;
          case "lyrics":
            je.push({
              key: Qe ? "lyrics" : "\xa9lyr",
              value: DQ(Me)
            });
            break;
          case "date":
            je.push({
              key: Qe ? "date" : "\xa9day",
              value: DQ(Me.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const ee of Me) "coverFront" === ee.kind && je.push({
              key: "covr",
              value: Ce("data", [ge(EQ[ee.mimeType] ?? 0), ge(0), Array.from(ee.data)])
            });
            break;
          case "trackNumber":
            if (Qe) {
              const Qe = void 0 !== ee.tracksTotal ? `${Me}/${ee.tracksTotal}` : Me.toString();
              je.push({
                key: "track",
                value: DQ(Qe)
              })
            } else je.push({
              key: "trkn",
              value: Ce("data", [ge(0), ge(0), he(0), he(Me), he(ee.tracksTotal ?? 0), he(0)])
            });
            break;
          case "discNumber":
            Qe || je.push({
              key: "disc",
              value: Ce("data", [ge(0), ge(0), he(0), he(Me), he(ee.discsTotal ?? 0), he(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, ne.K)(le)
        }
        if (ee.raw)
          for (const le in ee.raw) {
            const Me = ee.raw[le];
            null == Me || !Qe && 4 !== le.length || je.some((ee => ee.key === le)) || ("string" === typeof Me ? je.push({
              key: le,
              value: DQ(Me)
            }) : Me instanceof Uint8Array ? je.push({
              key: le,
              value: Ce("data", [ge(0), ge(0), Array.from(Me)])
            }) : Me instanceof Ae.h && je.push({
              key: le,
              value: Ce("data", [ge(EQ[Me.mimeType] ?? 0), ge(0), Array.from(Me.data)])
            }))
          }
        return je
      },
      uQ = ee => {
        const Qe = VQ(ee, !1);
        return 0 === Qe.length ? null : ye("meta", 0, 0, void 0, [Ze(!1, "mdir", "", "appl"), Ce("ilst", void 0, Qe.map((ee => Ce(ee.key, void 0, [ee.value]))))])
      },
      ZQ = ee => {
        const Qe = VQ(ee, !0);
        return 0 === Qe.length ? null : Ce("meta", void 0, [Ze(!1, "mdta", ""), ye("keys", 0, 0, [ge(Qe.length)], Qe.map((ee => Ce("mdta", [...ne.ld.encode(ee.key)])))), Ce("ilst", void 0, Qe.map(((ee, Qe) => {
          const je = String.fromCharCode(...ge(Qe + 1));
          return Ce(je, void 0, [ee.value])
        })))])
      },
      DQ = ee => Ce("data", [ge(1), ge(0), ...ne.ld.encode(ee)]),
      ej = (ee, Qe) => {
        switch (ee) {
          case "avc":
            return Qe.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return Qe
        }
      },
      Qj = {
        avc: ee => ee.info.decoderConfig && Ce("avcC", [...(0, ne.vd)(ee.info.decoderConfig.description)]),
        hevc: ee => ee.info.decoderConfig && Ce("hvcC", [...(0, ne.vd)(ee.info.decoderConfig.description)]),
        vp8: oQ,
        vp9: oQ,
        av1: ee => Ce("av1C", (0, Me.B)(ee.info.decoderConfig.codec)),
        prores: null
      },
      jj = (ee, Qe, je) => {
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
            return Qe
        }
        if (je) switch (ee) {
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
      lj = (ee, Qe) => {
        switch (ee) {
          case "aac":
          case "mp3":
          case "vorbis":
            return iQ;
          case "opus":
            return NQ;
          case "flac":
            return PQ;
          case "ac3":
            return pQ;
          case "eac3":
            return cQ;
          case "dts":
            return vQ
        }
        if (Qe) switch (ee) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return AQ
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
            return mQ
        }
        return null
      },
      Mj = {
        webvtt: "wvtt"
      },
      aj = {
        webvtt: ee => Ce("vttC", [...ne.ld.encode(ee.info.config.description)])
      },
      Rj = ee => {
        (0, ne.M)(3 === ee.length);
        let Qe = 0;
        for (let je = 0; je < 3; je++) Qe <<= 5, Qe += ee.charCodeAt(je) - 96;
        return Qe
      };
    var nj = je(44080),
      Yj = je(44084);
    const rj = ee => {
        const Qe = ee.filePos,
          je = oe(ee, 9),
          le = new Ne.d(je);
        if (4095 !== le.readBits(12)) return null;
        le.skipBits(1);
        if (0 !== le.readBits(2)) return null;
        const Me = le.readBits(1),
          ae = le.readBits(2) + 1,
          Re = le.readBits(4);
        if (15 === Re) return null;
        le.skipBits(1);
        const ne = le.readBits(3);
        if (0 === ne) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        le.skipBits(1), le.skipBits(1), le.skipBits(1), le.skipBits(1);
        const Ye = le.readBits(13);
        le.skipBits(11);
        const re = le.readBits(2) + 1;
        if (1 !== re) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let Ke = null;
        return 1 === Me ? ee.filePos -= 2 : Ke = le.readBits(16), {
          objectType: ae,
          samplingFrequencyIndex: Re,
          channelConfiguration: ne,
          frameLength: Ye,
          numberOfAacFrames: re,
          crcCheck: Ke,
          startPos: Qe
        }
      },
      oj = 57600,
      Kj = ee => {
        const Qe = {},
          je = ee.track;
        return void 0 !== je.metadata.name && (Qe.name = je.metadata.name), Qe
      },
      ij = function(ee, Qe) {
        const je = ee * Qe;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(je) : je
      },
      Aj = ee => {
        if (0 === ee.samples.length) return 0;
        let Qe = 1 / 0,
          je = -1 / 0;
        for (let le = 0; le < ee.samples.length; le++) {
          const Me = ee.samples[le];
          Me.timestamp < Qe && (Qe = Me.timestamp), Me.timestamp + Me.duration > je && (je = Me.timestamp + Me.duration)
        }
        return Qe === 1 / 0 ? 0 : je - Qe
      };
    class wj extends we {
      constructor(ee, Qe) {
        super(ee), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new Yj.e, this.auxWriter = new nj.b(this.auxTarget, !1), this.auxBoxWriter = new pe(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, ne.Gc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = Qe, this.formatOptions = {
          ...Qe._options
        }, this.isQuickTime = Qe instanceof Cj, this.isCmaf = Qe instanceof Wj, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (Qe instanceof Wj ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const ee = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((ee => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : ee instanceof Yj.e)), this.boxWriter = new pe(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof Yj.e && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const ee = await this.output._getInitTarget(),
            Qe = new nj.b(ee, !0);
          Qe.start(), this.initWriter = Qe, this.initBoxWriter = new pe(Qe)
        }
        const Qe = this.output.tracks.some((ee => ee.isVideoTrack() && "avc" === ee.source._codec));
        {
          const ee = this.initBoxWriter ?? this.boxWriter;
          if ((0, ne.M)(ee), this.formatOptions.onFtyp && ee.writer.startTrackingWrites(), ee.writeBox((ee => {
              const Qe = 512;
              return ee.isQuickTime ? Ce("ftyp", [Je("qt  "), ge(Qe), Je("qt  ")]) : ee.fragmented ? ee.cmaf ? Ce("ftyp", [Je("iso5"), ge(Qe), Je("iso5"), Je("iso6"), Je("mp41"), Je("cmfc"), Je("dash")]) : Ce("ftyp", [Je("iso5"), ge(Qe), Je("iso5"), Je("iso6"), Je("mp41")]) : Ce("ftyp", [Je("isom"), ge(Qe), Je("isom"), ee.holdsAvc ? Je("avc1") : [], Je("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: Qe,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: Qe,
              start: je
            } = ee.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(Qe, je)
          }
          this.ftypSize = ee.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const je of this.output.tracks)
            if (void 0 === je.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, ne.M)(this.writer), (0, ne.M)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = se(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const je of this.output.tracks) je.isVideoTrack() && je.metadata.decoderConfig ? this.getVideoTrackData(je, je.metadata.primingPacket ?? null, {
          decoderConfig: je.metadata.decoderConfig
        }) : je.isAudioTrack() && je.metadata.decoderConfig && this.getAudioTrackData(je, je.metadata.primingPacket ?? null, {
          decoderConfig: je.metadata.decoderConfig
        });
        ee()
      }
      allTracksAreKnown() {
        for (const ee of this.output.tracks)
          if (!ee.source._closed && !this.trackDatas.some((Qe => Qe.track === ee))) return !1;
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
          let Qe = (ee.hasVideo ? "video/" : ee.hasAudio ? "audio/" : "application/") + (ee.isQuickTime ? "quicktime" : "mp4");
          ee.codecStrings.length > 0 && (Qe += `; codecs="${[...new Set(ee.codecStrings)].join(", ")}"`);
          return Qe
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((ee => "video" === ee.type)),
          hasAudio: this.trackDatas.some((ee => "audio" === ee.type)),
          codecStrings: ee
        })
      }
      getVideoTrackData(ee, Qe, je) {
        const le = this.trackDatas.find((Qe => Qe.track === ee));
        if (le) return le;
        (0, Me.$)(je, ee.source._codec), (0, ne.M)(je), (0, ne.M)(je.decoderConfig);
        const ae = {
          ...je.decoderConfig
        };
        (0, ne.M)(void 0 !== ae.codedWidth), (0, ne.M)(void 0 !== ae.codedHeight);
        let Re = !1;
        if ("avc" !== ee.source._codec || ae.description) {
          if ("hevc" === ee.source._codec && !ae.description) {
            if (!Qe) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const ee = (0, fe.I)(Qe.data);
            if (!ee) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            ae.description = (0, fe.mb)(ee), Re = !0
          }
        } else {
          if (!Qe) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const ee = (0, fe.G)(Qe.data);
          if (!ee) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          ae.description = (0, fe.ib)(ee), Re = !0
        }
        const Ye = (0, ne.mb)(1 / (ee.metadata.frameRate ?? oj), 1e6).den,
          re = ae.displayAspectWidth,
          oe = ae.displayAspectHeight,
          Ke = void 0 === re || void 0 === oe ? {
            num: 1,
            den: 1
          } : (0, ne.ed)({
            num: re * ae.codedHeight,
            den: oe * ae.codedWidth
          }),
          ie = "ap4h" === ae.codec || "ap4x" === ae.codec,
          Ae = {
            muxer: this,
            track: ee,
            type: "video",
            info: {
              width: ae.codedWidth,
              height: ae.codedHeight,
              pixelAspectRatio: Ke,
              decoderConfig: ae,
              requiresAnnexBTransformation: Re,
              hasAlphaChannel: ie
            },
            timescale: Ye,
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
        return this.trackDatas.push(Ae), this.trackDatas.sort(((ee, Qe) => ee.track.id - Qe.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Ae
      }
      getAudioTrackData(ee, Qe, je) {
        const ae = this.trackDatas.find((Qe => Qe.track === ee));
        if (ae) return ae;
        (0, Me.U)(je, ee.source._codec), (0, ne.M)(je), (0, ne.M)(je.decoderConfig);
        const Re = {
          ...je.decoderConfig
        };
        let re = !1;
        if ("aac" === ee.source._codec && !Re.description) {
          if (!Qe) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const ee = rj(Ye.tempFromBytes(Qe.data));
          if (!ee) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const je = le.d[ee.samplingFrequencyIndex],
            Me = le.b[ee.channelConfiguration];
          if (void 0 === je || void 0 === Me) throw new Error("Invalid ADTS frame header.");
          Re.description = (0, le.f)({
            objectType: ee.objectType,
            outputSampleRate: je,
            outputNumberOfChannels: Me
          }), re = !0
        }
        if (!Qe) {
          if ("ac3" === ee.source._codec || "eac3" === ee.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === ee.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const oe = {
          muxer: this,
          track: ee,
          type: "audio",
          info: {
            numberOfChannels: je.decoderConfig.numberOfChannels,
            sampleRate: je.decoderConfig.sampleRate,
            decoderConfig: Re,
            requiresPcmTransformation: !this.isFragmented && Me.j.includes(ee.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: re,
            primingPacket: Qe
          },
          timescale: Re.sampleRate,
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
        return this.trackDatas.push(oe), this.trackDatas.sort(((ee, Qe) => ee.track.id - Qe.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), oe
      }
      getSubtitleTrackData(ee, Qe) {
        const je = this.trackDatas.find((Qe => Qe.track === ee));
        if (je) return je;
        (0, Me.Y)(Qe), (0, ne.M)(Qe), (0, ne.M)(Qe.config);
        const le = {
          muxer: this,
          track: ee,
          type: "subtitle",
          info: {
            config: Qe.config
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
        return this.trackDatas.push(le), this.trackDatas.sort(((ee, Qe) => ee.track.id - Qe.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), le
      }
      async addEncodedVideoPacket(ee, Qe, je) {
        const le = await this.mutex.acquire();
        try {
          const le = this.getVideoTrackData(ee, Qe, je);
          let Me = Qe.data;
          if (le.info.requiresAnnexBTransformation) {
            const ee = [...(0, fe.U)(Me)].map((ee => Me.subarray(ee.offset, ee.offset + ee.length)));
            if (0 === ee.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            Me = (0, fe.x)(ee, 4)
          }
          this.validateTimestamp(le.track, Qe.timestamp, "key" === Qe.type);
          const ae = this.createSampleForTrack(le, Me, Qe.timestamp, Qe.duration, Qe.type);
          await this.registerSample(le, ae)
        } finally {
          le()
        }
      }
      async addEncodedAudioPacket(ee, Qe, je) {
        const le = await this.mutex.acquire();
        try {
          const le = this.getAudioTrackData(ee, Qe, je);
          let ae = Qe.data;
          if (le.info.requiresAdtsStripping) {
            const ee = rj(Ye.tempFromBytes(ae));
            if (!ee) throw new Error("Expected ADTS frame, didn't get one.");
            const Qe = null === ee.crcCheck ? 7 : 9;
            ae = ae.subarray(Qe)
          }
          this.validateTimestamp(le.track, Qe.timestamp, "key" === Qe.type);
          let Re = Qe.timestamp,
            ne = Qe.duration;
          if (le.info.requiresPcmTransformation) {
            const ee = (0, Me.S)(le.info.decoderConfig.codec).sampleSize * le.info.numberOfChannels;
            if (ne = ae.byteLength / ee / le.info.sampleRate, null !== le.info.expectedNextPcmPacketTimestamp) {
              const ee = Re - le.info.expectedNextPcmPacketTimestamp;
              if (ee < .01) Re = le.info.expectedNextPcmPacketTimestamp;
              else {
                const Qe = await this.padWithSilence(le, le.info.expectedNextPcmPacketTimestamp, ee);
                Re = le.info.expectedNextPcmPacketTimestamp + Qe
              }
            }
            le.info.expectedNextPcmPacketTimestamp = Re + ne
          }
          const re = this.createSampleForTrack(le, ae, Re, ne, Qe.type);
          await this.registerSample(le, re)
        } finally {
          le()
        }
      }
      async padWithSilence(ee, Qe, je) {
        const le = ij(je, ee.timescale);
        if (je = le / ee.timescale, le > 0) {
          const {
            sampleSize: ae,
            silentValue: Re
          } = (0, Me.S)(ee.info.decoderConfig.codec), ne = le * ee.info.numberOfChannels, Ye = new Uint8Array(ae * ne).fill(Re), re = this.createSampleForTrack(ee, new Uint8Array(Ye.buffer), Qe, je, "key");
          await this.registerSample(ee, re)
        }
        return je
      }
      async addSubtitleCue(ee, Qe, je) {
        const le = await this.mutex.acquire();
        try {
          const le = this.getSubtitleTrackData(ee, je);
          this.validateTimestamp(le.track, Qe.timestamp, !0), "webvtt" === ee.source._codec && (le.cueQueue.push(Qe), await this.processWebVTTCues(le, Qe.timestamp))
        } finally {
          le()
        }
      }
      async processWebVTTCues(ee, Qe) {
        for (; ee.cueQueue.length > 0;) {
          ee.lastCueEndTimestamp ??= Math.min(0, ee.cueQueue[0].timestamp);
          const je = new Set([]);
          for (const re of ee.cueQueue)(0, ne.M)(re.timestamp <= Qe), (0, ne.M)(ee.lastCueEndTimestamp <= re.timestamp + re.duration), je.add(Math.max(re.timestamp, ee.lastCueEndTimestamp)), je.add(re.timestamp + re.duration);
          const le = [...je].sort(((ee, Qe) => ee - Qe)),
            Me = le[0],
            ae = le[1] ?? Me;
          if (Qe < ae) break;
          if (ee.lastCueEndTimestamp < Me) {
            this.auxWriter.seek(0);
            const Qe = bQ();
            this.auxBoxWriter.writeBox(Qe);
            const je = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              le = this.createSampleForTrack(ee, je, ee.lastCueEndTimestamp, Me - ee.lastCueEndTimestamp, "key");
            await this.registerSample(ee, le), ee.lastCueEndTimestamp = Me
          }
          this.auxWriter.seek(0);
          for (let Qe = 0; Qe < ee.cueQueue.length; Qe++) {
            const je = ee.cueQueue[Qe];
            if (je.timestamp >= ae) break;
            Pe.d.lastIndex = 0;
            const le = Pe.d.test(je.text),
              Re = je.timestamp + je.duration;
            let ne = ee.cueToSourceId.get(je);
            if (void 0 === ne && ae < Re && (ne = ee.nextSourceId++, ee.cueToSourceId.set(je, ne)), je.notes) {
              const ee = kQ(je.notes);
              this.auxBoxWriter.writeBox(ee)
            }
            const Ye = dQ(je.text, le ? Me : null, je.identifier ?? null, je.settings ?? null, ne ?? null);
            this.auxBoxWriter.writeBox(Ye), Re === ae && ee.cueQueue.splice(Qe--, 1)
          }
          const Re = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            Ye = this.createSampleForTrack(ee, Re, Me, ae - Me, "key");
          await this.registerSample(ee, Ye), ee.lastCueEndTimestamp = ae
        }
      }
      createSampleForTrack(ee, Qe, je, le, Me) {
        return {
          timestamp: je,
          decodeTimestamp: je,
          duration: le,
          data: Qe,
          size: Qe.byteLength,
          type: Me,
          timescaleUnitsToNextSample: ij(le, ee.timescale)
        }
      }
      processTimestamps(ee, Qe) {
        if (0 === ee.timestampProcessingQueue.length) return;
        if ("audio" === ee.type && ee.info.requiresPcmTransformation) {
          (0, ne.M)(!this.isFragmented), ee.startTimestampOffset ??= ee.timestampProcessingQueue[0].timestamp;
          let Qe = 0;
          for (let je = 0; je < ee.timestampProcessingQueue.length; je++) {
            const le = ee.timestampProcessingQueue[je];
            Qe += ij(le.duration, ee.timescale)
          }
          if (0 === ee.timeToSampleTable.length) ee.timeToSampleTable.push({
            sampleCount: Qe,
            sampleDelta: 1
          });
          else {
            (0, ne.ic)(ee.timeToSampleTable).sampleCount += Qe
          }
          return void(ee.timestampProcessingQueue.length = 0)
        }
        const je = ee.timestampProcessingQueue.map((ee => ee.timestamp)).sort(((ee, Qe) => ee - Qe));
        this.isFragmented ? ee.startTimestampOffset ??= Math.min(je[0], 0) : ee.startTimestampOffset ??= je[0];
        for (let le = 0; le < ee.timestampProcessingQueue.length; le++) {
          const Qe = ee.timestampProcessingQueue[le];
          Qe.decodeTimestamp = je[le];
          const Me = ij(Qe.timestamp - Qe.decodeTimestamp, ee.timescale),
            ae = ij(Qe.duration, ee.timescale);
          if (null !== ee.lastTimescaleUnits) {
            (0, ne.M)(ee.lastSample);
            const je = ij(Qe.decodeTimestamp, ee.timescale, !1),
              le = Math.round(je - ee.lastTimescaleUnits);
            if ((0, ne.M)(le >= 0), ee.lastTimescaleUnits += le, ee.lastSample.timescaleUnitsToNextSample = le, !this.isFragmented) {
              let Qe = (0, ne.ic)(ee.timeToSampleTable);
              if ((0, ne.M)(Qe), 1 === Qe.sampleCount) {
                Qe.sampleDelta = le;
                const je = ee.timeToSampleTable[ee.timeToSampleTable.length - 2];
                je && je.sampleDelta === le && (je.sampleCount++, ee.timeToSampleTable.pop(), Qe = je)
              } else Qe.sampleDelta !== le && (Qe.sampleCount--, ee.timeToSampleTable.push(Qe = {
                sampleCount: 1,
                sampleDelta: le
              }));
              Qe.sampleDelta === ae ? Qe.sampleCount++ : ee.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: ae
              });
              const je = (0, ne.ic)(ee.compositionTimeOffsetTable);
              (0, ne.M)(je), je.sampleCompositionTimeOffset === Me ? je.sampleCount++ : ee.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: Me
              })
            }
          } else ee.lastTimescaleUnits = ij(Qe.decodeTimestamp, ee.timescale, !1), this.isFragmented || (ee.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: ae
          }), ee.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: Me
          }));
          ee.lastSample = Qe
        }
        if (ee.timestampProcessingQueue.length = 0, (0, ne.M)(ee.lastSample), (0, ne.M)(null !== ee.lastTimescaleUnits), void 0 !== Qe && 0 === ee.lastSample.timescaleUnitsToNextSample) {
          (0, ne.M)("key" === Qe.type);
          const je = ij(Qe.timestamp, ee.timescale, !1),
            le = Math.round(je - ee.lastTimescaleUnits);
          ee.lastSample.timescaleUnitsToNextSample = le
        }
      }
      async registerSample(ee, Qe) {
        "key" === Qe.type && this.processTimestamps(ee, Qe), ee.timestampProcessingQueue.push(Qe), this.isFragmented ? (ee.sampleQueue.push(Qe), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(ee, Qe) : await this.addSampleToTrack(ee, Qe)
      }
      async addSampleToTrack(ee, Qe) {
        if (!this.isFragmented && (ee.samples.push(Qe), "reserve" === this.fastStart)) {
          const Qe = ee.track.metadata.maximumPacketCount;
          if ((0, ne.M)(void 0 !== Qe), ee.samples.length > Qe) throw new Error(`Track #${ee.track.id} has already reached the maximum packet count (${Qe}). Either add less packets or increase the maximum packet count.`)
        }
        let je = !1;
        if (ee.currentChunk) {
          ee.currentChunk.startTimestamp = Math.min(ee.currentChunk.startTimestamp, Qe.timestamp);
          const le = Qe.timestamp - ee.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const Me = this.trackDatas.every((je => {
              if (ee === je) return "key" === Qe.type;
              const le = je.sampleQueue[0];
              return le ? "key" === le.type : je.closed
            }));
            le >= this.minimumFragmentDuration && Me && Qe.timestamp > this.maxWrittenTimestamp && (je = !0, await this.finalizeFragment())
          } else je = le >= .5
        } else je = !0;
        je && (ee.currentChunk && await this.finalizeCurrentChunk(ee), ee.currentChunk = {
          startTimestamp: Qe.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, ne.M)(ee.currentChunk), ee.currentChunk.samples.push(Qe), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, Qe.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, Qe.timestamp + Qe.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, Qe.timestamp))
      }
      async finalizeCurrentChunk(ee) {
        if ((0, ne.M)(!this.isFragmented), (0, ne.M)(this.writer), !ee.currentChunk) return;
        ee.finalizedChunks.push(ee.currentChunk), this.finalizedChunks.push(ee.currentChunk);
        let Qe = ee.currentChunk.samples.length;
        if ("audio" === ee.type && ee.info.requiresPcmTransformation && (Qe = ee.currentChunk.samples.reduce(((Qe, je) => Qe + ij(je.duration, ee.timescale)), 0)), 0 !== ee.compactlyCodedChunkTable.length && (0, ne.ic)(ee.compactlyCodedChunkTable).samplesPerChunk === Qe || ee.compactlyCodedChunkTable.push({
            firstChunk: ee.finalizedChunks.length,
            samplesPerChunk: Qe
          }), "in-memory" !== this.fastStart) {
          ee.currentChunk.offset = this.writer.getPos();
          for (const Qe of ee.currentChunk.samples)(0, ne.M)(Qe.data), this.writer.write(Qe.data), Qe.data = null;
          await this.writer.flush()
        } else ee.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, ne.M)(this.isFragmented), ee || this.allTracksAreKnown()) ee: for (;;) {
          let Qe = null,
            je = 1 / 0;
          for (const Me of this.trackDatas) {
            if (!ee && 0 === Me.sampleQueue.length && !Me.closed) break ee;
            Me.sampleQueue.length > 0 && Me.sampleQueue[0].timestamp < je && (Qe = Me, je = Me.sampleQueue[0].timestamp)
          }
          if (!Qe) break;
          const le = Qe.sampleQueue.shift();
          await this.addSampleToTrack(Qe, le)
        }
      }
      async finalizeFragment() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, ne.M)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const ee = this.initBoxWriter ?? this.boxWriter;
          (0, ne.M)(ee), this.formatOptions.onMoov && ee.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const Qe = be(this);
          if (ee.writeBox(Qe), this.formatOptions.onMoov) {
            const {
              data: Qe,
              start: je
            } = ee.writer.stopTrackingWrites();
            this.formatOptions.onMoov(Qe, je)
          }
          if (this.isCmaf) {
            (0, ne.M)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new pe(this.writer);
            const ee = this.boxWriter.measureBox(Ie()),
              Qe = this.boxWriter.measureBox(He(this, 0));
            this.segmentHeaderSize = ee + Qe, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, ne.M)(this.writer), (0, ne.M)(this.boxWriter);
        const Qe = this.trackDatas.filter((ee => ee.currentChunk));
        if (0 === Qe.length) return void(ee && await this.writer.flush());
        const je = this.nextFragmentNumber++,
          le = UQ(je, Qe),
          Me = this.writer.getPos(),
          ae = Me + this.boxWriter.measureBox(le);
        let Re = ae + 8,
          Ye = 1 / 0;
        for (let Ae = 0; Ae < Qe.length; Ae++) {
          const ee = Qe[Ae];
          (0, ne.M)(ee.currentChunk), (0, ne.M)(null !== ee.startTimestampOffset), ee.currentChunk.offset = Re, ee.currentChunk.moofOffset = Me, ee.currentChunk.trafIndex = Ae, ee.currentChunk.startTimestamp -= ee.startTimestampOffset;
          for (const Qe of ee.currentChunk.samples) Re += Qe.size, Qe.timestamp -= ee.startTimestampOffset, Qe.decodeTimestamp -= ee.startTimestampOffset;
          Ye = Math.min(Ye, ee.currentChunk.startTimestamp)
        }
        const re = Re - ae,
          oe = re >= 2 ** 32;
        if (oe)
          for (const ne of Qe) ne.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const Ke = UQ(je, Qe);
        if (this.boxWriter.writeBox(Ke), this.formatOptions.onMoof) {
          const {
            data: ee,
            start: Qe
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(ee, Qe, Ye)
        }(0, ne.M)(this.writer.getPos() === ae), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const ie = se(oe);
        ie.size = re, this.boxWriter.writeBox(ie), this.writer.seek(ae + (oe ? 16 : 8));
        for (const ne of Qe)
          for (const ee of ne.currentChunk.samples) this.writer.write(ee.data), ee.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: ee,
            start: Qe
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(ee, Qe)
        }
        for (const ne of Qe) ne.finalizedChunks.push(ne.currentChunk), this.finalizedChunks.push(ne.currentChunk), ne.currentChunk = null;
        ee && await this.writer.flush()
      }
      async registerSampleFastStartReserve(ee, Qe) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(ee, Qe)) : ee.sampleQueue.push(Qe)
      }
      async createFastStartReserveMdat() {
        (0, ne.M)(this.writer), (0, ne.M)(this.boxWriter), this.ensureOneEnabledTrack();
        const ee = be(this),
          Qe = this.boxWriter.measureBox(ee) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, ne.M)(null !== this.ftypSize), this.writer.seek(this.ftypSize + Qe), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = se(!0), this.boxWriter.writeBox(this.mdat);
        for (const je of this.trackDatas) {
          for (const ee of je.sampleQueue) await this.addSampleToTrack(je, ee);
          je.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, ne.M)("reserve" === this.fastStart);
        let ee = 0;
        for (const Qe of this.trackDatas) {
          const je = Qe.track.metadata.maximumPacketCount;
          (0, ne.M)(void 0 !== je), ee += 8 * Math.ceil(2 / 3 * je), ee += 4 * je, ee += 8 * Math.ceil(2 / 3 * je), ee += 12 * Math.ceil(2 / 3 * je), ee += 4 * je, ee += 8 * je
        }
        return ee
      }
      async onTrackClose(ee) {
        const Qe = await this.mutex.acquire(),
          je = this.trackDatas.find((Qe => Qe.track === ee));
        je && (je.closed = !0, "subtitle" === je.type && "webvtt" === ee.source._codec && await this.processWebVTTCues(je, 1 / 0), this.processTimestamps(je)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), Qe()
      }
      ensureOneEnabledTrack() {
        for (const ee of ["video", "audio", "subtitle"]) {
          const Qe = this.trackDatas.filter((Qe => Qe.type === ee));
          if (0 === Qe.length) continue;
          if (!Qe.some((ee => !1 !== ee.track.metadata.disposition?.default))) {
            const ee = Qe[0];
            ee.track.metadata.disposition = {
              ...ee.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, ne.M)(this.isFragmented);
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
        for (const je of this.trackDatas) je.closed = !0, "subtitle" === je.type && "webvtt" === je.track.source._codec && await this.processWebVTTCues(je, 1 / 0), this.processTimestamps(je);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const je of this.trackDatas) {
            await this.finalizeCurrentChunk(je);
            const ee = Aj(je);
            if (ee > 0) {
              let Qe = 0;
              for (const ee of je.samples) Qe += ee.size;
              je.avgBitrate = Math.round(8 * Qe / ee)
            } else je.avgBitrate = 0;
            let Qe = 0,
              le = 0,
              Me = 0;
            for (let ae = 0; ae < je.samples.length; ae++) {
              const ee = je.samples[ae];
              for (le += ee.size; ee.decodeTimestamp - je.samples[Qe].decodeTimestamp >= 1;) le -= je.samples[Qe].size, Qe++;
              Me = Math.max(Me, le)
            }
            if (je.maxBitrate = 8 * Me, null !== je.startTimestampOffset)
              for (let ae = 0; ae < je.samples.length; ae++) {
                const ee = je.samples[ae];
                ee.timestamp -= je.startTimestampOffset, ee.decodeTimestamp -= je.startTimestampOffset
              }
          }
        if ((0, ne.M)(this.writer), (0, ne.M)(this.boxWriter), "in-memory" === this.fastStart) {
          let ee;
          this.mdat = se(!1);
          for (let je = 0; je < 2; je++) {
            const Qe = be(this),
              je = this.boxWriter.measureBox(Qe);
            ee = this.boxWriter.measureBox(this.mdat);
            let le = this.writer.getPos() + je + ee;
            for (const Me of this.finalizedChunks) {
              Me.offset = le;
              for (const {
                  data: Qe
                }
                of Me.samples)(0, ne.M)(Qe), le += Qe.byteLength, ee += Qe.byteLength
            }
            if (le < 2 ** 32) break;
            ee >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const Qe = be(this);
          if (this.boxWriter.writeBox(Qe), this.formatOptions.onMoov) {
            const {
              data: ee,
              start: Qe
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ee, Qe)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = ee, this.boxWriter.writeBox(this.mdat);
          for (const je of this.finalizedChunks)
            for (const ee of je.samples)(0, ne.M)(ee.data), this.writer.write(ee.data), ee.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: ee,
              start: Qe
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(ee, Qe)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const ee = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(Ie()), this.boxWriter.writeBox(He(this, ee))
          } else {
            const ee = this.writer.getPos(),
              je = (Qe = this.trackDatas, Ce("mfra", void 0, [...Qe.map(HQ), sQ()]));
            this.boxWriter.writeBox(je);
            const le = this.writer.getPos() - ee;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(le)
          }
        else {
          (0, ne.M)(this.mdat);
          const ee = this.boxWriter.offsets.get(this.mdat);
          (0, ne.M)(void 0 !== ee);
          const Qe = this.writer.getPos() - ee;
          if (this.mdat.size = Qe, this.mdat.largeSize = Qe >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: ee,
              start: Qe
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(ee, Qe)
          }
          const je = be(this);
          if ("reserve" === this.fastStart) {
            (0, ne.M)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(je);
            const ee = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: ee
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(je);
          if (this.formatOptions.onMoov) {
            const {
              data: ee,
              start: Qe
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ee, Qe)
          }
        }
        var Qe;
        ee()
      }
    }
    class fj {
      constructor(ee) {
        this.value = ee
      }
    }
    class Nj {
      constructor(ee) {
        this.value = ee
      }
    }
    class Pj {
      constructor(ee) {
        this.value = ee
      }
    }
    class mj {
      constructor(ee) {
        this.value = ee
      }
    }
    var pj;
    ! function(ee) {
      ee[ee.EBML = 440786851] = "EBML", ee[ee.EBMLVersion = 17030] = "EBMLVersion", ee[ee.EBMLReadVersion = 17143] = "EBMLReadVersion", ee[ee.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", ee[ee.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", ee[ee.DocType = 17026] = "DocType", ee[ee.DocTypeVersion = 17031] = "DocTypeVersion", ee[ee.DocTypeReadVersion = 17029] = "DocTypeReadVersion", ee[ee.Void = 236] = "Void", ee[ee.Segment = 408125543] = "Segment", ee[ee.SeekHead = 290298740] = "SeekHead", ee[ee.Seek = 19899] = "Seek", ee[ee.SeekID = 21419] = "SeekID", ee[ee.SeekPosition = 21420] = "SeekPosition", ee[ee.Duration = 17545] = "Duration", ee[ee.Info = 357149030] = "Info", ee[ee.TimestampScale = 2807729] = "TimestampScale", ee[ee.MuxingApp = 19840] = "MuxingApp", ee[ee.WritingApp = 22337] = "WritingApp", ee[ee.Tracks = 374648427] = "Tracks", ee[ee.TrackEntry = 174] = "TrackEntry", ee[ee.TrackNumber = 215] = "TrackNumber", ee[ee.TrackUID = 29637] = "TrackUID", ee[ee.TrackType = 131] = "TrackType", ee[ee.FlagEnabled = 185] = "FlagEnabled", ee[ee.FlagDefault = 136] = "FlagDefault", ee[ee.FlagForced = 21930] = "FlagForced", ee[ee.FlagOriginal = 21934] = "FlagOriginal", ee[ee.FlagHearingImpaired = 21931] = "FlagHearingImpaired", ee[ee.FlagVisualImpaired = 21932] = "FlagVisualImpaired", ee[ee.FlagCommentary = 21935] = "FlagCommentary", ee[ee.FlagLacing = 156] = "FlagLacing", ee[ee.Name = 21358] = "Name", ee[ee.Language = 2274716] = "Language", ee[ee.LanguageBCP47 = 2274717] = "LanguageBCP47", ee[ee.CodecID = 134] = "CodecID", ee[ee.CodecPrivate = 25506] = "CodecPrivate", ee[ee.CodecDelay = 22186] = "CodecDelay", ee[ee.SeekPreRoll = 22203] = "SeekPreRoll", ee[ee.DefaultDuration = 2352003] = "DefaultDuration", ee[ee.Video = 224] = "Video", ee[ee.PixelWidth = 176] = "PixelWidth", ee[ee.PixelHeight = 186] = "PixelHeight", ee[ee.DisplayWidth = 21680] = "DisplayWidth", ee[ee.DisplayHeight = 21690] = "DisplayHeight", ee[ee.DisplayUnit = 21682] = "DisplayUnit", ee[ee.AlphaMode = 21440] = "AlphaMode", ee[ee.Audio = 225] = "Audio", ee[ee.SamplingFrequency = 181] = "SamplingFrequency", ee[ee.Channels = 159] = "Channels", ee[ee.BitDepth = 25188] = "BitDepth", ee[ee.SimpleBlock = 163] = "SimpleBlock", ee[ee.BlockGroup = 160] = "BlockGroup", ee[ee.Block = 161] = "Block", ee[ee.BlockAdditions = 30113] = "BlockAdditions", ee[ee.BlockMore = 166] = "BlockMore", ee[ee.BlockAdditional = 165] = "BlockAdditional", ee[ee.BlockAddID = 238] = "BlockAddID", ee[ee.BlockDuration = 155] = "BlockDuration", ee[ee.ReferenceBlock = 251] = "ReferenceBlock", ee[ee.Cluster = 524531317] = "Cluster", ee[ee.Timestamp = 231] = "Timestamp", ee[ee.Cues = 475249515] = "Cues", ee[ee.CuePoint = 187] = "CuePoint", ee[ee.CueTime = 179] = "CueTime", ee[ee.CueTrackPositions = 183] = "CueTrackPositions", ee[ee.CueTrack = 247] = "CueTrack", ee[ee.CueClusterPosition = 241] = "CueClusterPosition", ee[ee.Colour = 21936] = "Colour", ee[ee.MatrixCoefficients = 21937] = "MatrixCoefficients", ee[ee.TransferCharacteristics = 21946] = "TransferCharacteristics", ee[ee.Primaries = 21947] = "Primaries", ee[ee.Range = 21945] = "Range", ee[ee.Projection = 30320] = "Projection", ee[ee.ProjectionType = 30321] = "ProjectionType", ee[ee.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", ee[ee.ProjectionPosePitch = 30324] = "ProjectionPosePitch", ee[ee.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", ee[ee.Attachments = 423732329] = "Attachments", ee[ee.AttachedFile = 24999] = "AttachedFile", ee[ee.FileDescription = 18046] = "FileDescription", ee[ee.FileName = 18030] = "FileName", ee[ee.FileMediaType = 18016] = "FileMediaType", ee[ee.FileData = 18012] = "FileData", ee[ee.FileUID = 18094] = "FileUID", ee[ee.Chapters = 272869232] = "Chapters", ee[ee.Tags = 307544935] = "Tags", ee[ee.Tag = 29555] = "Tag", ee[ee.Targets = 25536] = "Targets", ee[ee.TargetTypeValue = 26826] = "TargetTypeValue", ee[ee.TargetType = 25546] = "TargetType", ee[ee.TagTrackUID = 25541] = "TagTrackUID", ee[ee.TagEditionUID = 25545] = "TagEditionUID", ee[ee.TagChapterUID = 25540] = "TagChapterUID", ee[ee.TagAttachmentUID = 25542] = "TagAttachmentUID", ee[ee.SimpleTag = 26568] = "SimpleTag", ee[ee.TagName = 17827] = "TagName", ee[ee.TagLanguage = 17530] = "TagLanguage", ee[ee.TagString = 17543] = "TagString", ee[ee.TagBinary = 17541] = "TagBinary", ee[ee.ContentEncodings = 28032] = "ContentEncodings", ee[ee.ContentEncoding = 25152] = "ContentEncoding", ee[ee.ContentEncodingOrder = 20529] = "ContentEncodingOrder", ee[ee.ContentEncodingScope = 20530] = "ContentEncodingScope", ee[ee.ContentCompression = 20532] = "ContentCompression", ee[ee.ContentCompAlgo = 16980] = "ContentCompAlgo", ee[ee.ContentCompSettings = 16981] = "ContentCompSettings", ee[ee.ContentEncryption = 20533] = "ContentEncryption"
    }(pj || (pj = {}));
    pj.EBML, pj.Segment, pj.SeekHead, pj.Info, pj.Cluster, pj.Tracks, pj.Cues, pj.Attachments, pj.Chapters, pj.Tags;
    const cj = ee => ee < 256 ? 1 : ee < 65536 ? 2 : ee < 1 << 24 ? 3 : ee < 2 ** 32 ? 4 : ee < 2 ** 40 ? 5 : 6,
      vj = ee => ee < 256n ? 1 : ee < 65536n ? 2 : ee < 1n << 24n ? 3 : ee < 1n << 32n ? 4 : ee < 1n << 40n ? 5 : ee < 1n << 48n ? 6 : ee < 1n << 56n ? 7 : 8,
      Sj = ee => ee >= -64 && ee < 64 ? 1 : ee >= -8192 && ee < 8192 ? 2 : ee >= -1048576 && ee < 1 << 20 ? 3 : ee >= -(1 << 27) && ee < 1 << 27 ? 4 : ee >= -(2 ** 34) && ee < 2 ** 34 ? 5 : 6;
    class hj {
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
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cj(ee),
          je = 0;
        switch (Qe) {
          case 6:
            this.helperView.setUint8(je++, ee / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(je++, ee / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(je++, ee >> 24);
          case 3:
            this.helperView.setUint8(je++, ee >> 16);
          case 2:
            this.helperView.setUint8(je++, ee >> 8);
          case 1:
            this.helperView.setUint8(je++, ee);
            break;
          default:
            throw new Error("Bad unsigned int size " + Qe)
        }
        this.writer.write(this.helper.subarray(0, je))
      }
      writeUnsignedBigInt(ee) {
        let Qe = 0;
        for (let je = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vj(ee)) - 1; je >= 0; je--) this.helperView.setUint8(Qe++, Number(ee >> BigInt(8 * je) & 0xffn));
        this.writer.write(this.helper.subarray(0, Qe))
      }
      writeSignedInt(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sj(ee);
        ee < 0 && (ee += 2 ** (8 * Qe)), this.writeUnsignedInt(ee, Qe)
      }
      writeVarInt(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (ee => {
            if (ee < 127) return 1;
            if (ee < 16383) return 2;
            if (ee < 2097151) return 3;
            if (ee < 268435455) return 4;
            if (ee < 2 ** 35 - 1) return 5;
            if (ee < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + ee)
          })(ee),
          je = 0;
        switch (Qe) {
          case 1:
            this.helperView.setUint8(je++, 128 | ee);
            break;
          case 2:
            this.helperView.setUint8(je++, 64 | ee >> 8), this.helperView.setUint8(je++, ee);
            break;
          case 3:
            this.helperView.setUint8(je++, 32 | ee >> 16), this.helperView.setUint8(je++, ee >> 8), this.helperView.setUint8(je++, ee);
            break;
          case 4:
            this.helperView.setUint8(je++, 16 | ee >> 24), this.helperView.setUint8(je++, ee >> 16), this.helperView.setUint8(je++, ee >> 8), this.helperView.setUint8(je++, ee);
            break;
          case 5:
            this.helperView.setUint8(je++, 8 | ee / 2 ** 32 & 7), this.helperView.setUint8(je++, ee >> 24), this.helperView.setUint8(je++, ee >> 16), this.helperView.setUint8(je++, ee >> 8), this.helperView.setUint8(je++, ee);
            break;
          case 6:
            this.helperView.setUint8(je++, 4 | ee / 2 ** 40 & 3), this.helperView.setUint8(je++, ee / 2 ** 32 | 0), this.helperView.setUint8(je++, ee >> 24), this.helperView.setUint8(je++, ee >> 16), this.helperView.setUint8(je++, ee >> 8), this.helperView.setUint8(je++, ee);
            break;
          default:
            throw new Error("Bad EBML varint size " + Qe)
        }
        this.writer.write(this.helper.subarray(0, je))
      }
      writeAsciiString(ee) {
        this.writer.write(new Uint8Array(ee.split("").map((ee => ee.charCodeAt(0)))))
      }
      writeEBML(ee) {
        if (null !== ee)
          if (ee instanceof Uint8Array) this.writer.write(ee);
          else if (Array.isArray(ee))
          for (const Qe of ee) this.writeEBML(Qe);
        else if (this.offsets.set(ee, this.writer.getPos()), this.writeUnsignedInt(ee.id), Array.isArray(ee.data)) {
          const Qe = this.writer.getPos(),
            je = -1 === ee.size ? 1 : ee.size ?? 4; - 1 === ee.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + je);
          const le = this.writer.getPos();
          if (this.dataOffsets.set(ee, le), this.writeEBML(ee.data), -1 !== ee.size) {
            const ee = this.writer.getPos() - le,
              Me = this.writer.getPos();
            this.writer.seek(Qe), this.writeVarInt(ee, je), this.writer.seek(Me)
          }
        } else if ("number" === typeof ee.data) {
          const Qe = ee.size ?? cj(ee.data);
          this.writeVarInt(Qe), this.writeUnsignedInt(ee.data, Qe)
        } else if ("bigint" === typeof ee.data) {
          const Qe = ee.size ?? vj(ee.data);
          this.writeVarInt(Qe), this.writeUnsignedBigInt(ee.data, Qe)
        } else if ("string" === typeof ee.data) this.writeVarInt(ee.data.length), this.writeAsciiString(ee.data);
        else if (ee.data instanceof Uint8Array) this.writeVarInt(ee.data.byteLength, ee.size), this.writer.write(ee.data);
        else if (ee.data instanceof fj) this.writeVarInt(4), this.writeFloat32(ee.data.value);
        else if (ee.data instanceof Nj) this.writeVarInt(8), this.writeFloat64(ee.data.value);
        else if (ee.data instanceof Pj) {
          const Qe = ee.size ?? Sj(ee.data.value);
          this.writeVarInt(Qe), this.writeSignedInt(ee.data.value, Qe)
        } else if (ee.data instanceof mj) {
          const Qe = ne.ld.encode(ee.data.value);
          this.writeVarInt(Qe.length), this.writer.write(Qe)
        } else(0, ne.K)(ee.data)
      }
    }
    const Gj = {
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
    const Fj = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class gj extends we {
      constructor(ee, Qe) {
        super(ee), this.trackDatas = [], this.allTracksKnown = (0, ne.Gc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = Qe
      }
      async start() {
        const ee = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new hj(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const Qe of this.output.tracks) Qe.isVideoTrack() && Qe.metadata.decoderConfig ? this.getVideoTrackData(Qe, Qe.metadata.primingPacket ?? null, {
          decoderConfig: Qe.metadata.decoderConfig
        }) : Qe.isAudioTrack() && Qe.metadata.decoderConfig && this.getAudioTrackData(Qe, Qe.metadata.primingPacket ?? null, {
          decoderConfig: Qe.metadata.decoderConfig
        });
        ee()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const ee = {
          id: pj.EBML,
          data: [{
            id: pj.EBMLVersion,
            data: 1
          }, {
            id: pj.EBMLReadVersion,
            data: 1
          }, {
            id: pj.EBMLMaxIDLength,
            data: 4
          }, {
            id: pj.EBMLMaxSizeLength,
            data: 8
          }, {
            id: pj.DocType,
            data: this.format instanceof Ij ? "webm" : "matroska"
          }, {
            id: pj.DocTypeVersion,
            data: 4
          }, {
            id: pj.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(ee), this.format._options.onEbmlHeader) {
          const {
            data: ee,
            start: Qe
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(ee, Qe)
        }
      }
      maybeCreateSeekHead(ee) {
        if (this.format._options.appendOnly) return;
        const Qe = new Uint8Array([28, 83, 187, 107]),
          je = new Uint8Array([21, 73, 169, 102]),
          le = new Uint8Array([22, 84, 174, 107]),
          Me = new Uint8Array([25, 65, 164, 105]),
          ae = new Uint8Array([18, 84, 195, 103]),
          Re = {
            id: pj.SeekHead,
            data: [{
              id: pj.Seek,
              data: [{
                id: pj.SeekID,
                data: je
              }, {
                id: pj.SeekPosition,
                size: 5,
                data: ee ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: pj.Seek,
              data: [{
                id: pj.SeekID,
                data: le
              }, {
                id: pj.SeekPosition,
                size: 5,
                data: ee ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: pj.Seek,
              data: [{
                id: pj.SeekID,
                data: Me
              }, {
                id: pj.SeekPosition,
                size: 5,
                data: ee ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: pj.Seek,
              data: [{
                id: pj.SeekID,
                data: ae
              }, {
                id: pj.SeekPosition,
                size: 5,
                data: ee ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: pj.Seek,
              data: [{
                id: pj.SeekID,
                data: Qe
              }, {
                id: pj.SeekPosition,
                size: 5,
                data: ee ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = Re
      }
      createSegmentInfo() {
        const ee = {
          id: pj.Duration,
          data: new Nj(0)
        };
        this.segmentDuration = ee;
        const Qe = {
          id: pj.Info,
          data: [{
            id: pj.TimestampScale,
            data: 1e6
          }, {
            id: pj.MuxingApp,
            data: me.c
          }, {
            id: pj.WritingApp,
            data: me.c
          }, this.format._options.appendOnly ? null : ee]
        };
        this.segmentInfo = Qe
      }
      createTracks() {
        const ee = {
          id: pj.Tracks,
          data: []
        };
        this.tracksElement = ee;
        for (const Qe of this.trackDatas) {
          let je = Gj[Qe.track.source._codec];
          (0, ne.M)(je), "audio" === Qe.type && "dts" === Qe.track.source._codec && ("dtse" === Qe.info.decoderConfig.codec ? je = "A_DTS/EXPRESS" : "dtsl" === Qe.info.decoderConfig.codec && (je = "A_DTS/LOSSLESS"));
          let le = 0;
          if ("audio" === Qe.type && "opus" === Qe.track.source._codec) {
            le = 8e7;
            const ee = Qe.info.decoderConfig.description;
            if (ee) {
              const Qe = (0, ne.vd)(ee),
                je = (0, fe.eb)(Qe);
              le = Math.round(je.preSkip / Me.i * 1e9)
            }
          }
          ee.data.push({
            id: pj.TrackEntry,
            data: [{
              id: pj.TrackNumber,
              data: Qe.track.id
            }, {
              id: pj.TrackUID,
              data: Qe.track.id
            }, {
              id: pj.TrackType,
              data: Fj[Qe.type]
            }, !1 === Qe.track.metadata.disposition?.default ? {
              id: pj.FlagDefault,
              data: 0
            } : null, Qe.track.metadata.disposition?.forced ? {
              id: pj.FlagForced,
              data: 1
            } : null, Qe.track.metadata.disposition?.hearingImpaired ? {
              id: pj.FlagHearingImpaired,
              data: 1
            } : null, Qe.track.metadata.disposition?.visuallyImpaired ? {
              id: pj.FlagVisualImpaired,
              data: 1
            } : null, Qe.track.metadata.disposition?.original ? {
              id: pj.FlagOriginal,
              data: 1
            } : null, Qe.track.metadata.disposition?.commentary ? {
              id: pj.FlagCommentary,
              data: 1
            } : null, {
              id: pj.FlagLacing,
              data: 0
            }, {
              id: pj.Language,
              data: Qe.track.metadata.languageCode ?? ne.D
            }, {
              id: pj.CodecID,
              data: je
            }, Qe.codecPrivate ? {
              id: pj.CodecPrivate,
              data: (0, ne.vd)(Qe.codecPrivate)
            } : null, le > 0 ? {
              id: pj.SeekPreRoll,
              data: le
            } : null, void 0 !== Qe.track.metadata.name ? {
              id: pj.Name,
              data: new mj(Qe.track.metadata.name)
            } : null, "video" === Qe.type ? this.videoSpecificTrackInfo(Qe) : null, "audio" === Qe.type ? this.audioSpecificTrackInfo(Qe) : null, "subtitle" === Qe.type ? this.subtitleSpecificTrackInfo(Qe) : null]
          })
        }
      }
      videoSpecificTrackInfo(ee) {
        const {
          frameRate: Qe,
          transformationMatrix: je
        } = ee.track.metadata, le = [Qe ? {
          id: pj.DefaultDuration,
          data: 1e9 / Qe
        } : null];
        let Me, ae, Re;
        if (je) {
          Me = (0, ne.ob)(je);
          const ee = (0, ne.uc)((0, ne.Mc)(-Me), je);
          ae = Math.sign(ee[0]), Re = Math.sign(ee[4]), -1 === Re && (Re = 1, ae = -ae, Me = (0, ne.xc)(Me + 180))
        } else Me = ee.track.metadata.rotation ?? 0, ae = ee.track.metadata.flip ? -1 : 1, Re = 1;
        const Ye = Me ? (0, ne.xc)(-1 === ae ? Me : -Me) : 0,
          re = Math.round(Math.acos(ae) * ne.s),
          oe = Math.round(Math.acos(Re) * ne.s),
          Ke = !!ee.info.aspectRatio && ee.info.aspectRatio.num * ee.info.height !== ee.info.aspectRatio.den * ee.info.width,
          ie = ee.info.decoderConfig.colorSpace,
          Ae = {
            id: pj.Video,
            data: [{
              id: pj.PixelWidth,
              data: ee.info.width
            }, {
              id: pj.PixelHeight,
              data: ee.info.height
            }, Ke ? {
              id: pj.DisplayWidth,
              data: ee.info.aspectRatio.num
            } : null, Ke ? {
              id: pj.DisplayHeight,
              data: ee.info.aspectRatio.den
            } : null, Ke ? {
              id: pj.DisplayUnit,
              data: 3
            } : null, ee.info.alphaMode ? {
              id: pj.AlphaMode,
              data: 1
            } : null, (0, ne.hb)(ie) ? null : {
              id: pj.Colour,
              data: [{
                id: pj.MatrixCoefficients,
                data: null != ie?.matrix ? ne.p[ie.matrix] : 2
              }, {
                id: pj.TransferCharacteristics,
                data: null != ie?.transfer ? ne.y[ie.transfer] : 2
              }, {
                id: pj.Primaries,
                data: null != ie?.primaries ? ne.f[ie.primaries] : 2
              }, {
                id: pj.Range,
                data: null != ie?.fullRange ? ie.fullRange ? 2 : 1 : 0
              }]
            }, Ye || re || oe ? {
              id: pj.Projection,
              data: [{
                id: pj.ProjectionType,
                data: 0
              }, re ? {
                id: pj.ProjectionPoseYaw,
                data: new fj(re)
              } : null, oe ? {
                id: pj.ProjectionPosePitch,
                data: new fj(oe)
              } : null, Ye ? {
                id: pj.ProjectionPoseRoll,
                data: new fj((Ye + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return le.push(Ae), le
      }
      audioSpecificTrackInfo(ee) {
        const Qe = Me.j.includes(ee.track.source._codec) ? (0, Me.S)(ee.track.source._codec) : null;
        return [{
          id: pj.Audio,
          data: [{
            id: pj.SamplingFrequency,
            data: new fj(ee.info.sampleRate)
          }, {
            id: pj.Channels,
            data: ee.info.numberOfChannels
          }, Qe ? {
            id: pj.BitDepth,
            data: 8 * Qe.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(ee) {
        return []
      }
      maybeCreateTags() {
        const ee = [],
          Qe = (Qe, je) => {
            ee.push({
              id: pj.SimpleTag,
              data: [{
                id: pj.TagName,
                data: new mj(Qe)
              }, "string" === typeof je ? {
                id: pj.TagString,
                data: new mj(je)
              } : {
                id: pj.TagBinary,
                data: je
              }]
            })
          },
          je = this.output._metadataTags,
          le = new Set;
        for (const {
            key: Me,
            value: ae
          }
          of(0, ne.fc)(je)) switch (Me) {
          case "title":
            Qe("TITLE", ae), le.add("TITLE");
            break;
          case "description":
            Qe("DESCRIPTION", ae), le.add("DESCRIPTION");
            break;
          case "artist":
            Qe("ARTIST", ae), le.add("ARTIST");
            break;
          case "album":
            Qe("ALBUM", ae), le.add("ALBUM");
            break;
          case "albumArtist":
            Qe("ALBUM_ARTIST", ae), le.add("ALBUM_ARTIST");
            break;
          case "genre":
            Qe("GENRE", ae), le.add("GENRE");
            break;
          case "beatsPerMinute":
            Qe("BPM", ae.toString()), le.add("BPM");
            break;
          case "comment":
            Qe("COMMENT", ae), le.add("COMMENT");
            break;
          case "lyrics":
            Qe("LYRICS", ae), le.add("LYRICS");
            break;
          case "date":
            Qe("DATE", ae.toISOString().slice(0, 10)), le.add("DATE");
            break;
          case "trackNumber":
            Qe("PART_NUMBER", void 0 !== je.tracksTotal ? `${ae}/${je.tracksTotal}` : ae.toString()), le.add("PART_NUMBER");
            break;
          case "discNumber":
            Qe("DISC", void 0 !== je.discsTotal ? `${ae}/${je.discsTotal}` : ae.toString()), le.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, ne.K)(Me)
        }
        if (je.raw)
          for (const Me in je.raw) {
            const ee = je.raw[Me];
            null == ee || le.has(Me) || ("string" === typeof ee || ee instanceof Uint8Array) && Qe(Me, ee)
          }
        0 !== ee.length && (this.tagsElement = {
          id: pj.Tags,
          data: [{
            id: pj.Tag,
            data: [{
              id: pj.Targets,
              data: [{
                id: pj.TargetTypeValue,
                data: 50
              }, {
                id: pj.TargetType,
                data: "MOVIE"
              }]
            }, ...ee]
          }]
        })
      }
      maybeCreateAttachments() {
        const ee = this.output._metadataTags,
          Qe = [],
          je = new Set,
          le = ee.images ?? [];
        for (const Me of le) {
          let ee, le = Me.name;
          if (void 0 === le) {
            le = ("coverFront" === Me.kind ? "cover" : "coverBack" === Me.kind ? "back" : "image") + ((0, ne.Bb)(Me.mimeType) ?? "")
          }
          for (;;) {
            ee = 0n;
            for (let Qe = 0; Qe < 8; Qe++) ee <<= 8n, ee |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== ee && !je.has(ee)) break
          }
          je.add(ee), Qe.push({
            id: pj.AttachedFile,
            data: [void 0 !== Me.description ? {
              id: pj.FileDescription,
              data: new mj(Me.description)
            } : null, {
              id: pj.FileName,
              data: new mj(le)
            }, {
              id: pj.FileMediaType,
              data: Me.mimeType
            }, {
              id: pj.FileData,
              data: Me.data
            }, {
              id: pj.FileUID,
              data: ee
            }]
          })
        }
        for (const [Me, ae] of Object.entries(ee.raw ?? {})) {
          if (!(ae instanceof Ae.b)) continue;
          /^\d+$/.test(Me) && (le.find((ee => ee.mimeType === ae.mimeType && (0, ne.yd)(ee.data, ae.data))) || Qe.push({
            id: pj.AttachedFile,
            data: [void 0 !== ae.description ? {
              id: pj.FileDescription,
              data: new mj(ae.description)
            } : null, {
              id: pj.FileName,
              data: new mj(ae.name ?? "")
            }, {
              id: pj.FileMediaType,
              data: ae.mimeType ?? ""
            }, {
              id: pj.FileData,
              data: ae.data
            }, {
              id: pj.FileUID,
              data: BigInt(Me)
            }]
          }))
        }
        0 !== Qe.length && (this.attachmentsElement = {
          id: pj.Attachments,
          data: Qe
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const ee = {
          id: pj.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = ee, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(ee), this.format._options.onSegmentHeader) {
          const {
            data: ee,
            start: Qe
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(ee, Qe)
        }
      }
      createCues() {
        this.cues = {
          id: pj.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, ne.M)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const ee of this.output.tracks)
          if (!ee.source._closed && !this.trackDatas.some((Qe => Qe.track === ee))) return !1;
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
          let Qe = (ee.hasVideo ? "video/" : ee.hasAudio ? "audio/" : "application/") + (ee.isWebM ? "webm" : "x-matroska");
          ee.codecStrings.length > 0 && (Qe += `; codecs="${[...new Set(ee.codecStrings.filter(Boolean))].join(", ")}"`);
          return Qe
        })({
          isWebM: this.format instanceof Ij,
          hasVideo: this.trackDatas.some((ee => "video" === ee.type)),
          hasAudio: this.trackDatas.some((ee => "audio" === ee.type)),
          codecStrings: ee
        })
      }
      getVideoTrackData(ee, Qe, je) {
        const le = this.trackDatas.find((Qe => Qe.track === ee));
        if (le) return le;
        (0, Me.$)(je, ee.source._codec), (0, ne.M)(je), (0, ne.M)(je.decoderConfig), (0, ne.M)(void 0 !== je.decoderConfig.codedWidth), (0, ne.M)(void 0 !== je.decoderConfig.codedHeight);
        const ae = je.decoderConfig.displayAspectWidth,
          Re = je.decoderConfig.displayAspectHeight,
          Ye = void 0 === ae || void 0 === Re ? null : (0, ne.ed)({
            num: ae,
            den: Re
          }),
          re = {
            track: ee,
            type: "video",
            info: {
              width: je.decoderConfig.codedWidth,
              height: je.decoderConfig.codedHeight,
              aspectRatio: Ye,
              decoderConfig: je.decoderConfig,
              alphaMode: ee.metadata.canBeTransparent || (Qe ? !!Qe.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: je.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === ee.source._codec ? re.codecPrivate = new Uint8Array((0, Me.F)(re.info.decoderConfig.codec)) : "av1" === ee.source._codec ? re.codecPrivate = new Uint8Array((0, Me.B)(re.info.decoderConfig.codec)) : "prores" === ee.source._codec && (re.codecPrivate = ne.ld.encode(je.decoderConfig.codec)), this.trackDatas.push(re), this.trackDatas.sort(((ee, Qe) => ee.track.id - Qe.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), re
      }
      getAudioTrackData(ee, Qe, je) {
        const ae = this.trackDatas.find((Qe => Qe.track === ee));
        if (ae) return ae;
        (0, Me.U)(je, ee.source._codec), (0, ne.M)(je), (0, ne.M)(je.decoderConfig);
        const Re = {
          ...je.decoderConfig
        };
        let re = !1;
        if ("aac" === ee.source._codec && !Re.description) {
          if (!Qe) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const ee = rj(Ye.tempFromBytes(Qe.data));
          if (!ee) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const je = le.d[ee.samplingFrequencyIndex],
            Me = le.b[ee.channelConfiguration];
          if (void 0 === je || void 0 === Me) throw new Error("Invalid ADTS frame header.");
          Re.description = (0, le.f)({
            objectType: ee.objectType,
            outputSampleRate: je,
            outputNumberOfChannels: Me
          }), re = !0
        }
        const oe = {
          track: ee,
          type: "audio",
          info: {
            numberOfChannels: je.decoderConfig.numberOfChannels,
            sampleRate: je.decoderConfig.sampleRate,
            decoderConfig: Re,
            requiresAdtsStripping: re
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Re.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(oe), this.trackDatas.sort(((ee, Qe) => ee.track.id - Qe.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), oe
      }
      getSubtitleTrackData(ee, Qe) {
        const je = this.trackDatas.find((Qe => Qe.track === ee));
        if (je) return je;
        (0, Me.Y)(Qe), (0, ne.M)(Qe), (0, ne.M)(Qe.config);
        const le = {
          track: ee,
          type: "subtitle",
          info: {
            config: Qe.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: ne.ld.encode(Qe.config.description),
          closed: !1
        };
        return this.trackDatas.push(le), this.trackDatas.sort(((ee, Qe) => ee.track.id - Qe.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), le
      }
      async addEncodedVideoPacket(ee, Qe, je) {
        const le = await this.mutex.acquire();
        try {
          const le = this.getVideoTrackData(ee, Qe, je);
          le.info.alphaMode ??= !!Qe.sideData.alpha;
          let Me = Qe.data;
          if ("prores" === ee.source._codec) {
            if (Me.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            Me = Me.subarray(8)
          }
          const ae = "key" === Qe.type;
          this.validateTimestamp(le.track, Qe.timestamp, ae);
          let Re = Qe.timestamp,
            Ye = Qe.duration;
          void 0 !== ee.metadata.frameRate && (Re = (0, ne.Nc)(Re, ee.metadata.frameRate), Ye = (0, ne.Nc)(Ye, ee.metadata.frameRate));
          const re = le.info.alphaMode ? Qe.sideData.alpha ?? null : null,
            oe = this.createInternalChunk(Me, Re, Ye, Qe.type, re);
          "vp9" === ee.source._codec && this.fixVP9ColorSpace(le, oe), le.chunkQueue.push(oe), await this.interleaveChunks()
        } finally {
          le()
        }
      }
      async addEncodedAudioPacket(ee, Qe, je) {
        const le = await this.mutex.acquire();
        try {
          const le = this.getAudioTrackData(ee, Qe, je);
          let Me = Qe.data;
          if (le.info.requiresAdtsStripping) {
            const ee = rj(Ye.tempFromBytes(Me));
            if (!ee) throw new Error("Expected ADTS frame, didn't get one.");
            const Qe = null === ee.crcCheck ? 7 : 9;
            Me = Me.subarray(Qe)
          }
          const ae = "key" === Qe.type;
          this.validateTimestamp(le.track, Qe.timestamp, ae);
          const Re = this.createInternalChunk(Me, Qe.timestamp, Qe.duration, Qe.type);
          le.chunkQueue.push(Re), await this.interleaveChunks()
        } finally {
          le()
        }
      }
      async addSubtitleCue(ee, Qe, je) {
        const le = await this.mutex.acquire();
        try {
          const le = this.getSubtitleTrackData(ee, je);
          this.validateTimestamp(le.track, Qe.timestamp, !0);
          let Me = Qe.text;
          const ae = Math.round(1e3 * Qe.timestamp);
          Pe.d.lastIndex = 0, Me = Me.replace(Pe.d, (ee => {
            const Qe = (0, Pe.g)(ee.slice(1, -1)) - ae;
            return `<${(0,Pe.c)(Qe)}>`
          }));
          const Re = ne.ld.encode(Me),
            Ye = `${Qe.settings??""}\n${Qe.identifier??""}\n${Qe.notes??""}`,
            re = this.createInternalChunk(Re, Qe.timestamp, Qe.duration, "key", Ye.trim() ? ne.ld.encode(Ye) : null);
          le.chunkQueue.push(re), await this.interleaveChunks()
        } finally {
          le()
        }
      }
      async interleaveChunks() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (ee || this.allTracksAreKnown()) {
          ee: for (;;) {
            let Qe = null,
              je = 1 / 0;
            for (const Me of this.trackDatas) {
              if (!ee && 0 === Me.chunkQueue.length && !Me.closed) break ee;
              Me.chunkQueue.length > 0 && Me.chunkQueue[0].timestamp < je && (Qe = Me, je = Me.chunkQueue[0].timestamp)
            }
            if (!Qe) break;
            const le = Qe.chunkQueue.shift();
            this.writeBlock(Qe, le)
          }
          ee || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(ee, Qe) {
        if ("key" !== Qe.type) return;
        if (!ee.info.decoderConfig.colorSpace || !ee.info.decoderConfig.colorSpace.matrix) return;
        const je = new Ne.d(Qe.data);
        je.skipBits(2);
        const le = je.readBits(1),
          Me = (je.readBits(1) << 1) + le;
        3 === Me && je.skipBits(1);
        if (je.readBits(1)) return;
        if (0 !== je.readBits(1)) return;
        je.skipBits(2);
        if (4817730 !== je.readBits(24)) return;
        Me >= 2 && je.skipBits(1);
        const ae = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [ee.info.decoderConfig.colorSpace.matrix];
        (0, ne.Dd)(Qe.data, je.pos, je.pos + 3, ae)
      }
      createInternalChunk(ee, Qe, je, le) {
        return {
          data: ee,
          type: le,
          timestamp: Qe,
          duration: je,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(ee, Qe) {
        this.segment || this.createSegment();
        const je = Math.round(1e3 * Qe.timestamp),
          le = this.trackDatas.every((je => {
            if (ee === je) return "key" === Qe.type;
            const le = je.chunkQueue[0];
            return le ? "key" === le.type : je.closed
          }));
        let Me = !1;
        if (this.currentCluster) {
          (0, ne.M)(null !== this.currentClusterStartMsTimestamp), (0, ne.M)(null !== this.currentClusterMaxMsTimestamp);
          const ee = je - this.currentClusterStartMsTimestamp;
          Me = le && je > this.currentClusterMaxMsTimestamp && ee >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || ee > 32767
        } else Me = !0;
        Me && this.createNewCluster(je);
        const ae = je - this.currentClusterStartMsTimestamp;
        if (ae < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const ee = this.format instanceof Ij ? "WebM" : "Matroska";
            Re.b._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${ee}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const Ye = new Uint8Array(4),
          re = new DataView(Ye.buffer);
        re.setUint8(0, 128 | ee.track.id), re.setInt16(1, ae, !1);
        const oe = Math.round(1e3 * Qe.duration);
        if (!!Qe.additions || "subtitle" === ee.type) {
          const le = {
            id: pj.BlockGroup,
            data: [{
              id: pj.Block,
              data: [Ye, Qe.data]
            }, "delta" === Qe.type ? {
              id: pj.ReferenceBlock,
              data: new Pj(ee.lastWrittenMsTimestamp - je)
            } : null, Qe.additions ? {
              id: pj.BlockAdditions,
              data: [{
                id: pj.BlockMore,
                data: [{
                  id: pj.BlockAddID,
                  data: 1
                }, {
                  id: pj.BlockAdditional,
                  data: Qe.additions
                }]
              }]
            } : null, oe > 0 ? {
              id: pj.BlockDuration,
              data: oe
            } : null]
          };
          this.ebmlWriter.writeEBML(le)
        } else {
          re.setUint8(3, Number("key" === Qe.type) << 7);
          const ee = {
            id: pj.SimpleBlock,
            data: [Ye, Qe.data]
          };
          this.ebmlWriter.writeEBML(ee)
        }
        this.startTimestamp = Math.min(this.startTimestamp, je), this.endTimestamp = Math.max(this.endTimestamp, je + oe), ee.lastWrittenMsTimestamp = je, this.trackDatasInCurrentCluster.has(ee) || this.trackDatasInCurrentCluster.set(ee, {
          firstMsTimestamp: je
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, je)
      }
      createNewCluster(ee) {
        ee = Math.max(0, ee), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: pj.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: pj.Timestamp,
            data: ee
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = ee, this.currentClusterMaxMsTimestamp = ee, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, ne.M)(this.currentCluster), !this.format._options.appendOnly) {
          const ee = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            Qe = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(ee, 5), this.writer.seek(Qe)
        }
        if (this.format._options.onCluster) {
          (0, ne.M)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: ee,
            start: Qe
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(ee, Qe, this.currentClusterStartMsTimestamp / 1e3)
        }
        const ee = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          Qe = new Map;
        for (const [le, {
            firstMsTimestamp: Me
          }] of this.trackDatasInCurrentCluster) Qe.has(Me) || Qe.set(Me, []), Qe.get(Me).push(le);
        const je = [...Qe.entries()].sort(((ee, Qe) => ee[0] - Qe[0]));
        for (const [le, Me] of je)(0, ne.M)(this.cues), this.cues.data.push({
          id: pj.CuePoint,
          data: [{
            id: pj.CueTime,
            data: Math.max(0, le)
          }, ...Me.map((Qe => ({
            id: pj.CueTrackPositions,
            data: [{
              id: pj.CueTrack,
              data: Qe.track.id
            }, {
              id: pj.CueClusterPosition,
              data: ee
            }]
          })))]
        })
      }
      async onTrackClose(ee) {
        const Qe = await this.mutex.acquire(),
          je = this.trackDatas.find((Qe => Qe.track === ee));
        je && (je.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), Qe()
      }
      async finalize() {
        const ee = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const Qe of this.trackDatas) Qe.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, ne.M)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const ee = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(ee, 6);
          const Qe = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new Nj(Qe), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, ne.M)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        ee()
      }
    }
    const tj = new Uint32Array(256);
    for (let Hj = 0; Hj < 256; Hj++) {
      let ee = Hj << 24;
      for (let Qe = 0; Qe < 8; Qe++) ee = 2147483648 & ee ? ee << 1 ^ 79764919 : ee << 1;
      tj[Hj] = ee >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const Bj = new Uint32Array(256);
    for (let Hj = 0; Hj < 256; Hj++) {
      let ee = Hj << 24;
      for (let Qe = 0; Qe < 8; Qe++) ee = 2147483648 & ee ? ee << 1 ^ 79764919 : ee << 1;
      Bj[Hj] = ee >>> 0 & 4294967295
    }
    const zj = ee => {
        let Qe = 4294967295;
        for (let je = 0; je < ee.length; je++) {
          const le = ee[je];
          Qe = (Qe << 8 ^ Bj[Qe >>> 24 ^ le]) >>> 0
        }
        return Qe
      },
      Lj = new Uint8Array(16);
    {
      const ee = (0, ne.sd)(Lj);
      Lj[0] = 0, ee.setUint16(1, 45069, !1), ee.setUint16(3, 1, !1), Lj[5] = 193, Lj[6] = 0, Lj[7] = 0, ee.setUint16(8, 1, !1), ee.setUint16(10, 61440, !1), ee.setUint32(12, zj(Lj.subarray(0, 12)), !1)
    }
    var Tj;
    je(44092);
    ! function(ee) {
      ee[ee.PCM = 1] = "PCM", ee[ee.IEEE_FLOAT = 3] = "IEEE_FLOAT", ee[ee.ALAW = 6] = "ALAW", ee[ee.MULAW = 7] = "MULAW", ee[ee.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(Tj || (Tj = {}));
    je(44096), je(44104), je(44011);
    class Uj {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((ee => Me.q.includes(ee)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((ee => Me.c.includes(ee)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((ee => Me.m.includes(ee)))
      }
      _codecUnsupportedHint(ee) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class qj extends Uj {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!ee || "object" !== typeof ee) throw new TypeError("options must be an object.");
        if (void 0 !== ee.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(ee.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== ee.minimumFragmentDuration && (!(0, ne.Ub)(ee.minimumFragmentDuration) || ee.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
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
        return new wj(ee, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class Jj extends qj {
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
        return [...Me.q, ...Me.f, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Me.m]
      }
      _codecUnsupportedHint(ee) {
        return (new Cj).getSupportedCodecs().includes(ee) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class Wj extends qj {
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
        return [...Me.q, ...Me.f, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Me.m]
      }
    }
    class Cj extends qj {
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
        return [...Me.q, ...Me.c]
      }
      _codecUnsupportedHint(ee) {
        return (new Jj).getSupportedCodecs().includes(ee) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class yj extends Uj {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!ee || "object" !== typeof ee) throw new TypeError("options must be an object.");
        if (void 0 !== ee.appendOnly && "boolean" !== typeof ee.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== ee.minimumClusterDuration && (!(0, ne.Ub)(ee.minimumClusterDuration) || ee.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== ee.onEbmlHeader && "function" !== typeof ee.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== ee.onSegmentHeader && "function" !== typeof ee.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== ee.onCluster && "function" !== typeof ee.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = ee
      }
      _createMuxer(ee) {
        return new gj(ee, this)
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
        return [...Me.q, ...Me.f, ...Me.j.filter((ee => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(ee))), ...Me.m]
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
    class Ij extends yj {
      constructor(ee) {
        super(ee)
      }
      getSupportedCodecs() {
        return [...Me.q.filter((ee => ["vp8", "vp9", "av1"].includes(ee))), ...Me.c.filter((ee => ["opus", "vorbis"].includes(ee))), ...Me.m]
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
        return (new yj).getSupportedCodecs().includes(ee) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  44011: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => pe
    });
    var le = je(44017),
      Me = je(44022),
      ae = je(44030),
      Re = je(44104),
      ne = je(44084),
      Ye = je(44080),
      re = je(44056),
      oe = je(44092),
      Ke = je(44046);
    const ie = ["video", "audio", "subtitle"];
    class Ae {
      constructor(ee, Qe, je, le, Me) {
        this.id = ee, this.output = Qe, this.type = je, this.source = le, this.metadata = Me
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
        if (!(ee instanceof Ae)) throw new TypeError("other must be an OutputTrack.");
        if (this === ee) return !1;
        const Qe = (0, le.pd)(this.metadata.group),
          je = (0, le.pd)(ee.metadata.group);
        for (const le of Qe) {
          if (this.type !== ee.type && je.some((ee => le === ee))) return !0;
          if (je.some((ee => le._pairedGroups.has(ee)))) return !0
        }
        return !1
      }
    }
    class we extends Ae {
      constructor(ee, Qe, je, le) {
        super(ee, Qe, "video", je, le)
      }
    }
    class fe extends Ae {
      constructor(ee, Qe, je, le) {
        super(ee, Qe, "audio", je, le)
      }
    }
    class Ne extends Ae {
      constructor(ee, Qe, je, le) {
        super(ee, Qe, "subtitle", je, le)
      }
    }
    class Pe {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(ee) {
        if (!(ee instanceof Pe)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === ee) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(ee), ee._pairedGroups.add(this)
      }
    }
    const me = ee => {
      if (!ee || "object" !== typeof ee) throw new TypeError("metadata must be an object.");
      if (void 0 !== ee.languageCode && !(0, le.Mb)(ee.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== ee.name && "string" !== typeof ee.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== ee.disposition && (0, Me.n)(ee.disposition), void 0 !== ee.maximumPacketCount && (!Number.isInteger(ee.maximumPacketCount) || ee.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== ee.bitrate && (!Number.isFinite(ee.bitrate) || ee.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== ee.averageBitrate && (!Number.isFinite(ee.averageBitrate) || ee.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== ee.group && !(ee.group instanceof Pe) && (!Array.isArray(ee.group) || ee.group.some((ee => !(ee instanceof Pe))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class pe extends le.j {
      get target() {
        const ee = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(ee);
        const Qe = this._getRootTarget();
        if ((0, le.Yb)(Qe)) throw new TypeError(ee);
        return Qe
      }
      constructor(ee) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new Pe, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new le.c, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !ee || "object" !== typeof ee) throw new TypeError("options must be an object.");
        if (!(ee.format instanceof ae.k)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(ee.target instanceof ne.l || ee.target instanceof ne.i)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (ee.target instanceof ne.l && this._rememberTarget(ee.target), void 0 !== ee.initTarget && !(ee.initTarget instanceof ne.l) && "function" !== typeof ee.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== ee.onFinalize && "function" !== typeof ee.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = ee.format, this.HK = ee.target, this._onFinalize = ee.onFinalize ?? null, this._initTarget = ee.initTarget ?? null, this._initTarget instanceof ne.l && this._rememberTarget(this._initTarget), this._muxer = ee.format._createMuxer(this)
      }
      _getTargetValidated(ee) {
        (0, le.M)(this.HK instanceof ne.i);
        const Qe = this.HK.getTarget(ee),
          je = ee => {
            if (!(ee instanceof ne.l)) throw new TypeError("getTarget must return a Target.");
            return ee
          };
        return (0, le.Yb)(Qe) ? Qe.then(je) : je(Qe)
      }
      async _getTarget(ee) {
        (0, le.M)(this.HK instanceof ne.i);
        const Qe = await this._getTargetValidated(ee);
        return this._emit("target", {
          target: Qe,
          request: ee,
          isRoot: ee.isRoot
        }), "canceled" === this.state ? await Qe._close() : this._rememberTarget(Qe), Qe
      }
      _rememberTarget(ee) {
        this._unfinalizedTargets.add(ee), ee.on("finalized", (() => this._unfinalizedTargets.delete(ee)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, le.M)(null !== this._initTarget), this._initTarget instanceof ne.l) return this._initTarget;
        const ee = await this._initTarget();
        return "canceled" === this.state ? await ee._close() : this._rememberTarget(ee), ee
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.HK instanceof ne.l) return this._emit("target", {
          target: this.HK,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.HK, this.HK;
        const ee = {
            path: this.HK.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          Qe = this._getTargetValidated(ee),
          je = Qe => ("canceled" === this.state ? Qe._close() : this._rememberTarget(Qe), this._emit("target", {
            target: Qe,
            request: ee,
            isRoot: !0
          }), this._rootTarget = Qe, Qe);
        return (0, le.Yb)(Qe) ? this._rootTargetPromise = Qe.then(je) : je(Qe)
      }
      _getRootWriter(ee) {
        return this._rootWriterPromise ??= (async () => {
          const Qe = await this._getRootTarget(),
            je = new Ye.b(Qe, "boolean" === typeof ee ? ee : ee(Qe));
          return je.start(), je
        })()
      }
      addVideoTrack(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ee instanceof Re.m)) throw new TypeError("source must be a VideoSource.");
        if (me(Qe), void 0 !== Qe.rotation && ![0, 90, 180, 270].includes(Qe.rotation)) throw new TypeError(`Invalid video rotation: ${Qe.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== Qe.flip && "boolean" !== typeof Qe.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== Qe.transformationMatrix && (!Array.isArray(Qe.transformationMatrix) || 9 !== Qe.transformationMatrix.length || !Qe.transformationMatrix.every((ee => Number.isFinite(ee))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== Qe.frameRate && (!Number.isFinite(Qe.frameRate) || Qe.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${Qe.frameRate}. Must be a positive number.`);
        if (void 0 !== Qe.hasOnlyKeyPackets && "boolean" !== typeof Qe.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== Qe.canBeTransparent && "boolean" !== typeof Qe.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== Qe.decoderConfig && (0, Ke.$)({
            decoderConfig: Qe.decoderConfig
          }, ee._codec), void 0 !== Qe.primingPacket) {
          if (!(Qe.primingPacket instanceof oe.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === Qe.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const je = {
          ...Qe
        };
        return je.group ??= this.defaultTrackGroup, this._addTrack(new we(this.tracks.length + 1, this, ee, je))
      }
      addAudioTrack(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ee instanceof Re.d)) throw new TypeError("source must be an AudioSource.");
        if (me(Qe), void 0 !== Qe.decoderConfig && (0, Ke.U)({
            decoderConfig: Qe.decoderConfig
          }, ee._codec), void 0 !== Qe.primingPacket) {
          if (!(Qe.primingPacket instanceof oe.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === Qe.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const je = {
          ...Qe
        };
        return je.group ??= this.defaultTrackGroup, this._addTrack(new fe(this.tracks.length + 1, this, ee, je))
      }
      addSubtitleTrack(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ee instanceof Re.j)) throw new TypeError("source must be a SubtitleSource.");
        me(Qe);
        const je = {
          ...Qe
        };
        return je.group ??= this.defaultTrackGroup, this._addTrack(new Ne(this.tracks.length + 1, this, ee, je))
      }
      setMetadataTags(ee) {
        if ((0, Me.k)(ee), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = ee
      }
      _addTrack(ee) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (ee.source._connectedTrack) throw new Error("Source is already used for a track.");
        const Qe = this.format.getSupportedTrackCounts(),
          je = this.tracks.reduce(((Qe, je) => Qe + (je.type === ee.type ? 1 : 0)), 0),
          le = Qe[ee.type].max;
        if (je === le) throw new Error(0 === le ? `${this.format._name} does not support ${ee.type} tracks.` : `${this.format._name} does not support more than ${le} ${ee.type} track` + (1 === le ? "" : "s") + ".");
        const Me = Qe.total.max;
        if (this.tracks.length === Me) throw new Error(`${this.format._name} does not support more than ${Me} tracks` + (1 === Me ? "" : "s") + " in total.");
        if (ee.isVideoTrack()) {
          const Qe = this.format.getSupportedVideoCodecs();
          if (0 === Qe.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(ee.source._codec));
          if (!Qe.includes(ee.source._codec)) throw new Error(`Codec '${ee.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${Qe.map((ee=>`'${ee}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ee.source._codec))
        } else if (ee.isAudioTrack()) {
          const Qe = this.format.getSupportedAudioCodecs();
          if (0 === Qe.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(ee.source._codec));
          if (!Qe.includes(ee.source._codec)) throw new Error(`Codec '${ee.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Qe.map((ee=>`'${ee}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ee.source._codec))
        } else if (ee.isSubtitleTrack()) {
          const Qe = this.format.getSupportedSubtitleCodecs();
          if (0 === Qe.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(ee.source._codec));
          if (!Qe.includes(ee.source._codec)) throw new Error(`Codec '${ee.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Qe.map((ee=>`'${ee}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ee.source._codec))
        }
        return this.tracks.push(ee), ee.source._connectedTrack = ee, ee
      }
      hasEnoughTracks() {
        const ee = this.format.getSupportedTrackCounts();
        for (const je of ie) {
          if (this.tracks.reduce(((ee, Qe) => ee + (Qe.type === je ? 1 : 0)), 0) < ee[je].min) return !1
        }
        const Qe = ee.total.min;
        return !(this.tracks.length < Qe)
      }
      async start() {
        const ee = this.format.getSupportedTrackCounts();
        for (const je of ie) {
          const Qe = this.tracks.reduce(((ee, Qe) => ee + (Qe.type === je ? 1 : 0)), 0),
            le = ee[je].min;
          if (Qe < le) throw new Error(le === ee[je].max ? `${this.format._name} requires exactly ${le} ${je} track${1===le?"":"s"}.` : `${this.format._name} requires at least ${le} ${je} track${1===le?"":"s"}.`)
        }
        const Qe = ee.total.min;
        if (this.tracks.length < Qe) throw new Error(Qe === ee.total.max ? `${this.format._name} requires exactly ${Qe} track` + (1 === Qe ? "" : "s") + "." : `${this.format._name} requires at least ${Qe} track` + (1 === Qe ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (re.b._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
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
        })() : void("finalized" === this.state && re.b._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (re.b._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const ee = await this._mutex.acquire();
          try {
            const ee = this.tracks.map((ee => ee.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(ee), await this._muxer.finalize(), this._rootWriterPromise) {
              const ee = await this._rootWriterPromise;
              ee.finalized || (await ee.flush(), await ee.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (Qe) {
            throw this.state = "canceled", Qe
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((ee => ee._close().catch((() => {}))))), this._unfinalizedTargets.clear(), ee()
          }
        })()
      }
    }
  },
  44092: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      d: () => Me
    });
    var le = je(44017);
    const Me = new Uint8Array(0);
    class ae {
      constructor(ee, Qe, je, le) {
        let ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Re = arguments.length > 5 ? arguments[5] : void 0,
          ne = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = ee, this.type = Qe, this.timestamp = je, this.duration = le, this.sequenceNumber = ae, ee === Me && void 0 === Re) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === Re && (Re = ee.byteLength), !(ee instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== Qe && "delta" !== Qe) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(je)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(le) || le < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(ae)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(Re) || Re < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== ne && ("object" !== typeof ne || !ne)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== ne?.alpha && !(ne.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== ne?.alphaByteLength && (!Number.isInteger(ne.alphaByteLength) || ne.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = Re, this.sideData = ne ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === Me
      }
      get microsecondTimestamp() {
        return Math.trunc(le.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(le.w * this.duration)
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
      static fromEncodedChunk(ee, Qe) {
        if (!(ee instanceof EncodedVideoChunk || ee instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const je = new Uint8Array(ee.byteLength);
        return ee.copyTo(je), new ae(je, ee.type, ee.timestamp / 1e6, (ee.duration ?? 0) / 1e6, void 0, void 0, Qe)
      }
      clone(ee) {
        if (void 0 !== ee && ("object" !== typeof ee || null === ee)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== ee?.data && !(ee.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== ee?.type && "key" !== ee.type && "delta" !== ee.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== ee?.timestamp && !Number.isFinite(ee.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== ee?.duration && !Number.isFinite(ee.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== ee?.sequenceNumber && !Number.isFinite(ee.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== ee?.sideData && ("object" !== typeof ee.sideData || null === ee.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new ae(ee?.data ?? this.data, ee?.type ?? this.type, ee?.timestamp ?? this.timestamp, ee?.duration ?? this.duration, ee?.sequenceNumber ?? this.sequenceNumber, this.byteLength, ee?.sideData ?? this.sideData)
      }
    }
  },
  44101: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Te,
      d: () => Ae,
      e: () => He,
      g: () => ye,
      i: () => ve
    });
    var le = je(44017),
      Me = je(44056),
      ae = function(ee, Qe, je) {
        if (null !== Qe && void 0 !== Qe) {
          if ("object" !== typeof Qe && "function" !== typeof Qe) throw new TypeError("Object expected.");
          var le, Me;
          if (je) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            le = Qe[Symbol.asyncDispose]
          }
          if (void 0 === le) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            le = Qe[Symbol.dispose], je && (Me = le)
          }
          if ("function" !== typeof le) throw new TypeError("Object not disposable.");
          Me && (le = function() {
            try {
              Me.call(this)
            } catch (ee) {
              return Promise.reject(ee)
            }
          }), ee.stack.push({
            value: Qe,
            dispose: le,
            async: je
          })
        } else je && ee.stack.push({
          async: !0
        });
        return Qe
      },
      Re = function(ee) {
        return function(Qe) {
          function je(je) {
            Qe.error = Qe.hasError ? new ee(je, Qe.error, "An error was suppressed during disposal.") : je, Qe.hasError = !0
          }
          var le, Me = 0;
          return function ee() {
            for (; le = Qe.stack.pop();) try {
              if (!le.async && 1 === Me) return Me = 0, Qe.stack.push(le), Promise.resolve().then(ee);
              if (le.dispose) {
                var ae = le.dispose.call(le.value);
                if (le.async) return Me |= 2, Promise.resolve(ae).then(ee, (function(Qe) {
                  return je(Qe), ee()
                }))
              } else Me |= 1
            } catch (Re) {
              je(Re)
            }
            if (1 === Me) return Qe.hasError ? Promise.reject(Qe.error) : Promise.resolve();
            if (Qe.hasError) throw Qe.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(ee, Qe, je) {
        var le = new Error(je);
        return le.name = "SuppressedError", le.error = ee, le.suppressed = Qe, le
      });
    (0, le.zc)();
    let ne = -1 / 0,
      Ye = -1 / 0,
      re = null;
    "undefined" !== typeof FinalizationRegistry && (re = new FinalizationRegistry((ee => {
      const Qe = performance.now();
      "video" === ee.type ? (Qe - ne >= 1e3 && (Me.b._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), ne = Qe), "undefined" !== typeof VideoFrame && ee.data instanceof VideoFrame && ee.data.close()) : (Qe - Ye >= 1e3 && (Me.b._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), Ye = Qe), "undefined" !== typeof AudioData && ee.data instanceof AudioData && ee.data.close())
    })));
    class oe {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const Ke = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      ie = new Set(Ke);
    class Ae {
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
        return Math.trunc(le.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(le.w * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(ee, Qe) {
        if (this._closed = !1, ee instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && ee instanceof SharedArrayBuffer || ArrayBuffer.isView(ee)) {
          if (!Qe || "object" !== typeof Qe) throw new TypeError("init must be an object.");
          if (void 0 === Qe.format || !ie.has(Qe.format)) throw new TypeError("init.format must be one of: " + Ke.join(", "));
          if (!Number.isInteger(Qe.codedWidth) || Qe.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(Qe.codedHeight) || Qe.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== Qe.rotation && ![0, 90, 180, 270].includes(Qe.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Qe.flip && "boolean" !== typeof Qe.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Qe.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Qe.duration && (!Number.isFinite(Qe.duration) || Qe.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== Qe.layout) {
            if (!Array.isArray(Qe.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const ee of Qe.layout) {
              if (!ee || "object" !== typeof ee || Array.isArray(ee)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(ee.offset) || ee.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(ee.stride) || ee.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== Qe.visibleRect && (0, le.Bd)(Qe.visibleRect, "init.visibleRect"), void 0 !== Qe.displayWidth && (!Number.isInteger(Qe.displayWidth) || Qe.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== Qe.displayHeight && (!Number.isInteger(Qe.displayHeight) || Qe.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== Qe.displayWidth !== (void 0 !== Qe.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = Qe.format, this.rotation = Qe.rotation ?? 0, this.flip = Qe.flip ?? !1, this.timestamp = Qe.timestamp, this.duration = Qe.duration ?? 0;
          const je = Qe.layout ?? he(Qe.format, Qe.codedWidth, Qe.codedHeight);
          let Me = Qe.colorSpace ?? null;
          null === Me && (Me = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: Qe.visibleRect?.left ?? 0,
            top: Qe.visibleRect?.top ?? 0,
            width: Qe.visibleRect?.width ?? Qe.codedWidth,
            height: Qe.visibleRect?.height ?? Qe.codedHeight
          }, void 0 !== Qe.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? Qe.displayWidth : Qe.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? Qe.displayHeight : Qe.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = Qe._doNotCopy ? (0, le.vd)(ee) : (0, le.vd)(ee).slice(), this._layout = je, this.colorSpace = new me(Me)
        } else if ("undefined" !== typeof VideoFrame && ee instanceof VideoFrame) {
          if (void 0 !== Qe?.rotation && ![0, 90, 180, 270].includes(Qe.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Qe?.flip && "boolean" !== typeof Qe.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== Qe?.timestamp && !Number.isFinite(Qe?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== Qe?.duration && (!Number.isFinite(Qe.duration) || Qe.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== Qe?.visibleRect && (0, le.Bd)(Qe.visibleRect, "init.visibleRect"), this._data = ee, this._layout = null, this.format = ee.format, this.visibleRect = {
            left: ee.visibleRect?.x ?? 0,
            top: ee.visibleRect?.y ?? 0,
            width: ee.visibleRect?.width ?? ee.codedWidth,
            height: ee.visibleRect?.height ?? ee.codedHeight
          }, this.rotation = Qe?.rotation ?? 0, this.flip = Qe?.flip ?? !1, this.squarePixelWidth = ee.displayWidth, this.squarePixelHeight = ee.displayHeight, this.timestamp = Qe?.timestamp ?? ee.timestamp / 1e6, this.duration = Qe?.duration ?? (ee.duration ?? 0) / 1e6, this.colorSpace = new me(ee.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && ee instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && ee instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && ee instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && ee instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && ee instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && ee instanceof OffscreenCanvas) {
          if (!Qe || "object" !== typeof Qe) throw new TypeError("init must be an object.");
          if (void 0 !== Qe.rotation && ![0, 90, 180, 270].includes(Qe.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Qe.flip && "boolean" !== typeof Qe.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Qe.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Qe.duration && (!Number.isFinite(Qe.duration) || Qe.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== Qe.visibleRect && (0, le.Bd)(Qe.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new Ae(new VideoFrame(ee, {
            timestamp: Math.trunc(Qe.timestamp * le.w),
            duration: Math.trunc((Qe.duration ?? 0) * le.w) || void 0,
            visibleRect: Qe.visibleRect && {
              x: Qe.visibleRect.left,
              y: Qe.visibleRect.top,
              width: Qe.visibleRect.width,
              height: Qe.visibleRect.height
            }
          }), Qe);
          let je = 0,
            Me = 0;
          if ("naturalWidth" in ee ? (je = ee.naturalWidth, Me = ee.naturalHeight) : "videoWidth" in ee ? (je = ee.videoWidth, Me = ee.videoHeight) : "width" in ee && (je = Number(ee.width), Me = Number(ee.height)), !je || !Me) throw new TypeError("Could not determine dimensions.");
          const ae = Qe.visibleRect ?? {
              left: 0,
              top: 0,
              width: je,
              height: Me
            },
            Re = new OffscreenCanvas(ae.width, ae.height),
            ne = Re.getContext("2d", {
              alpha: (0, le.Kb)(),
              willReadFrequently: !0
            });
          if (!ne) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          ne.drawImage(ee, -ae.left, -ae.top), this._data = Re, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: ae.width,
            height: ae.height
          }, this.squarePixelWidth = ae.width, this.squarePixelHeight = ae.height, this.rotation = Qe.rotation ?? 0, this.flip = Qe.flip ?? !1, this.timestamp = Qe.timestamp, this.duration = Qe.duration ?? 0, this.colorSpace = new me({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(ee instanceof oe)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!Qe || "object" !== typeof Qe) throw new TypeError("init must be an object.");
          if (void 0 !== Qe.rotation && ![0, 90, 180, 270].includes(Qe.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Qe.flip && "boolean" !== typeof Qe.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Qe.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Qe.duration && (!Number.isFinite(Qe.duration) || Qe.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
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
          this.rotation = Qe.rotation ?? 0, this.flip = Qe.flip ?? !1, this.timestamp = Qe.timestamp, this.duration = Qe.duration ?? 0, this.colorSpace = ee.getColorSpace()
        }
        this.encodeOptions = Qe?.encodeOptions ?? {}, this.pixelAspectRatio = (0, le.ed)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), re?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, le.M)(null !== this._data), this._data instanceof oe ? new Ae(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : pe(this._data) ? new Ae(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, le.M)(this._layout), new Ae(this._data, {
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
        })) : new Ae(this._data, {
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
        this._closed || (re?.unregister(this), this._data instanceof oe ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : pe(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (Se(ee), this._closed) throw new Error("VideoSample is closed.");
        if (null == (ee.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (pe(this._data)) return this._data.allocationSize(ee);
        return Fe(this, ee).allocationSize
      }
      async copyTo(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, le.Db)(ee)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (Se(Qe), this._closed) throw new Error("VideoSample is closed.");
        if (null == (Qe.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, le.M)(null !== this._data), pe(this._data)) return this._data.copyTo(ee, Qe);
        if (Qe.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(Qe.format)) {
          if (!(this._data instanceof oe)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const je = this.toVideoFrame(),
              le = await je.copyTo(ee, Qe);
            return je.close(), le
          } {
            const je = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const le = ae(je, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, Qe.colorSpace ?? "srgb"), !1);
              if (!(le instanceof Ae)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(le.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${le.format}' instead.`);
              return await le.copyTo(ee, Qe)
            } catch (ie) {
              je.error = ie, je.hasError = !0
            } finally {
              Re(je)
            }
          }
        }
        const je = Fe(this, Qe);
        (0, le.M)(this.format);
        const Me = (0, le.vd)(ee);
        if (Me.byteLength < je.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${je.allocationSize}, Available: ${Me.byteLength}`);
        const ne = Ge(this.format);
        let Ye;
        if (this._data instanceof oe) {
          let ee = this._data.getDataPlanes();
          if ((0, le.Yb)(ee) && (ee = await ee), !Array.isArray(ee) || ee.some((ee => !(ee.data instanceof Uint8Array) || !Number.isInteger(ee.stride) || ee.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          Ye = ee
        } else if (this._data instanceof Uint8Array)(0, le.M)(this._layout), (0, le.M)(this._layout.length === ne.length), Ye = this._layout.map(((ee, Qe) => {
          const je = Math.ceil(this.codedHeight / ne[Qe].heightDivisor);
          return {
            data: this._data.subarray(ee.offset, ee.offset + ee.stride * je),
            stride: ee.stride
          }
        }));
        else {
          const ee = this._data.getContext("2d");
          (0, le.M)(ee);
          const Qe = ee.getImageData(0, 0, this.codedWidth, this.codedHeight);
          Ye = [{
            data: (0, le.vd)(Qe.data),
            stride: 4 * this.codedWidth
          }]
        }
        const re = [],
          Ke = ne.length;
        for (let le = 0; le < Ke; le++) {
          const ee = je.computedLayouts[le],
            Qe = Ye[le].stride,
            ae = Ye[le].data;
          let Re = ee.sourceTop * Qe;
          Re += ee.sourceLeftBytes;
          let ne = ee.destinationOffset;
          const oe = ee.sourceWidthBytes,
            Ke = {
              offset: ne,
              stride: ee.destinationStride
            };
          for (let je = 0; je < ee.sourceHeight; je++) {
            if (Re + oe > ae.byteLength) throw new Error("Source buffer OOB read.");
            if (ne + oe > Me.byteLength) throw new Error("Destination buffer OOB write.");
            const je = ae.subarray(Re, Re + oe);
            Me.set(je, ne), Re += Qe, ne += ee.destinationStride
          }
          re.push(Ke)
        }
        if (void 0 !== Qe.format) {
          const ee = this.format.startsWith("RGB") !== Qe.format.startsWith("RGB"),
            le = this.format.includes("X") && Qe.format.includes("A");
          if (ee || le)
            for (let Qe = 0; Qe < je.allocationSize; Qe += 4) {
              if (ee) {
                const ee = Me[Qe],
                  je = Me[Qe + 2];
                Me[Qe] = je, Me[Qe + 2] = ee
              }
              le && (Me[Qe + 3] = 255)
            }
        }
        return re
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, le.M)(null !== this._data), this._data instanceof oe) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const ee = this._data.getDataPlanes();
          if ((0, le.Yb)(ee)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const Qe = ee.reduce(((ee, Qe) => ee + Qe.data.byteLength), 0),
            je = new Uint8Array(Qe);
          let Me = 0;
          const ae = [];
          for (const le of ee) je.set(le.data, Me), ae.push(Me), Me += le.data.byteLength;
          return new VideoFrame(je, {
            format: this.format,
            layout: ee.map(((ee, Qe) => ({
              offset: ae[Qe],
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
        return pe(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, le.M)(this._layout), new VideoFrame(this._data, {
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
      draw(ee, Qe, je, le, Me, ae, Re, ne, Ye) {
        let re = 0,
          oe = 0,
          Ke = this.displayWidth,
          ie = this.displayHeight,
          Ae = 0,
          we = 0,
          fe = this.displayWidth,
          Ne = this.displayHeight;
        if (void 0 !== ae ? (re = Qe, oe = je, Ke = le, ie = Me, Ae = ae, we = Re, void 0 !== ne ? (fe = ne, Ne = Ye) : (fe = Ke, Ne = ie)) : (Ae = Qe, we = je, void 0 !== le && (fe = le, Ne = Me)), !("undefined" !== typeof CanvasRenderingContext2D && ee instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && ee instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(re)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(oe)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(Ke) || Ke < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(ie) || ie < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(Ae)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(we)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(fe) || fe < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(Ne) || Ne < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: re,
          sy: oe,
          sWidth: Ke,
          sHeight: ie
        } = this._unmapSourceRegion(re, oe, Ke, ie, this.rotation, this.flip));
        const Pe = this.toCanvasImageSource();
        ee.save();
        const me = Ae + fe / 2,
          pe = we + Ne / 2;
        ee.translate(me, pe), this.flip && ee.scale(-1, 1), ee.rotate(this.rotation * Math.PI / 180);
        const ce = this.rotation % 180 === 0 ? 1 : fe / Ne;
        ee.scale(1 / ce, ce), ee.drawImage(Pe, re, oe, Ke, ie, -fe / 2, -Ne / 2, fe, Ne), ee.restore()
      }
      drawWithFit(ee, Qe) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && ee instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && ee instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Qe || "object" !== typeof Qe) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(Qe.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== Qe.rotation && ![0, 90, 180, 270].includes(Qe.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== Qe.flip && "boolean" !== typeof Qe.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== Qe.crop && ve(Qe.crop, "options.");
        const je = ee.canvas.width,
          le = ee.canvas.height,
          Me = Qe.rotation ?? this.rotation,
          ae = Qe.flip ?? this.flip,
          [Re, ne] = Me % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Ye, re, oe, Ke, ie = Qe.crop;
        ie && (ie = ce(ie, Re, ne));
        const {
          sx: Ae,
          sy: we,
          sWidth: fe,
          sHeight: Ne
        } = this._unmapSourceRegion(Qe.crop?.left ?? 0, Qe.crop?.top ?? 0, Qe.crop?.width ?? Re, Qe.crop?.height ?? ne, Me, ae);
        if ("fill" === Qe.fit) Ye = 0, re = 0, oe = je, Ke = le;
        else {
          const [ee, Me] = Qe.crop ? [Qe.crop.width, Qe.crop.height] : [Re, ne], ae = "contain" === Qe.fit ? Math.min(je / ee, le / Me) : Math.max(je / ee, le / Me);
          oe = ee * ae, Ke = Me * ae, Ye = (je - oe) / 2, re = (le - Ke) / 2
        }
        ee.save();
        const Pe = Me % 180 === 0 ? 1 : oe / Ke;
        ee.translate(je / 2, le / 2), ae && ee.scale(-1, 1), ee.rotate(Me * Math.PI / 180), ee.scale(1 / Pe, Pe), ee.translate(-je / 2, -le / 2), ee.drawImage(this.toCanvasImageSource(), Ae, we, fe, Ne, Ye, re, oe, Ke), ee.restore()
      }
      _unmapSourceRegion(ee, Qe, je, le, Me, ae) {
        if (ae) {
          ee = (Me % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - ee - je
        }
        return 90 === Me ? [ee, Qe, je, le] = [Qe, this.squarePixelHeight - ee - je, le, je] : 180 === Me ? [ee, Qe] = [this.squarePixelWidth - ee - je, this.squarePixelHeight - Qe - le] : 270 === Me && ([ee, Qe, je, le] = [this.squarePixelWidth - Qe - le, ee, le, je]), {
          sx: ee,
          sy: Qe,
          sWidth: je,
          sHeight: le
        }
      }
      _drawWithFitAndMipmapping(ee, Qe, je) {
        const le = ee.width,
          Me = ee.height,
          [ae, Re] = je.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          ne = je.crop ? je.crop.width : ae,
          Ye = je.crop ? je.crop.height : Re;
        let re = 0;
        2 * le < ne && 2 * Me < Ye && (re = Math.floor(Math.log2(Math.min(ne / le, Ye / Me))));
        const oe = le * 2 ** re,
          Ke = Me * 2 ** re,
          {
            canvas: ie,
            context: Ae,
            isNew: we
          } = re > 0 ? Pe(oe, Ke) : {
            canvas: ee,
            context: Qe,
            isNew: je.targetIsFresh
          };
        Ae.imageSmoothingQuality = "high", je.fillBlack ? (Ae.fillStyle = "black", Ae.fillRect(0, 0, oe, Ke)) : we || Ae.clearRect(0, 0, oe, Ke), this.drawWithFit(Ae, {
          fit: je.fit,
          rotation: je.rotation,
          flip: je.flip,
          crop: je.crop
        }), Ae.globalCompositeOperation = "copy";
        for (let fe = re; fe > 1; fe--) {
          const ee = le * 2 ** fe,
            Qe = Me * 2 ** fe;
          Ae.drawImage(ie, 0, 0, ee, Qe, 0, 0, ee / 2, Qe / 2)
        }
        Ae.globalCompositeOperation = "source-over", re > 0 && (Qe.imageSmoothingQuality = "high", Qe.globalCompositeOperation = "copy", Qe.drawImage(ie, 0, 0, 2 * le, 2 * Me, 0, 0, le, Me), Qe.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, le.M)(null !== this._data), this._data instanceof oe || this._data instanceof Uint8Array) {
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
        if (void 0 !== ee.crop && ve(ee.crop, "options."), void 0 !== ee.alpha && !["keep", "discard"].includes(ee.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: Qe,
          flip: je
        } = (0, le.jb)(this.rotation, this.flip, ee.rotate ?? 0, ee.flip ?? !1), [Me, ae] = Qe % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Re = ee.crop;
        Re && (Re = ce(Re, Me, ae));
        const ne = Re ? Re.width : Me,
          Ye = Re ? Re.height : ae,
          re = ne / Ye;
        let oe, Ke;
        void 0 !== ee.width && void 0 === ee.height ? (oe = ee.width, Ke = oe / re) : void 0 === ee.width && void 0 !== ee.height ? (Ke = ee.height, oe = Ke * re) : void 0 !== ee.width && void 0 !== ee.height ? (oe = ee.width, Ke = ee.height) : (oe = ne, Ke = Ye), oe = (0, le.Qc)(oe, ee.roundDimensionsTo ?? 1), Ke = (0, le.Qc)(Ke, ee.roundDimensionsTo ?? 1);
        const ie = {
          width: oe,
          height: Ke,
          fit: ee.fit ?? "fill",
          rotation: Qe,
          flip: je,
          crop: Re ?? {
            left: 0,
            top: 0,
            width: Me,
            height: ae
          },
          alpha: ee.alpha ?? "keep"
        };
        for (const Ae of we) {
          let ee = Ae(this, ie);
          if ((0, le.Yb)(ee) && (ee = await ee), null !== ee) return ee
        }
        const {
          canvas: fe,
          context: Ne,
          isNew: me
        } = Pe(ie.width, ie.height);
        return this._drawWithFitAndMipmapping(fe, Ne, {
          fit: ie.fit,
          rotation: ie.rotation,
          flip: ie.flip,
          crop: ie.crop,
          targetIsFresh: me,
          fillBlack: "discard" === ie.alpha
        }), new Ae(fe, {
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
    const we = [],
      fe = [];
    let Ne = 0;
    const Pe = (ee, Qe) => {
      for (const le of fe)
        if (le.canvas.width === ee && le.canvas.height === Qe) return le.age = Ne++, {
          canvas: le.canvas,
          context: le.context,
          isNew: !1
        };
      let je;
      if ("undefined" !== typeof OffscreenCanvas) je = new OffscreenCanvas(ee, Qe);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        je = document.createElement("canvas"), je.width = ee, je.height = Qe
      }
      const Me = je.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!Me) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return fe.length >= 3 && fe.splice((0, le.J)(fe, (ee => ee.age)), 1), fe.push({
        canvas: je,
        context: Me,
        age: Ne++
      }), {
        canvas: je,
        context: Me,
        isNew: !0
      }
    };
    class me {
      constructor(ee) {
        if (void 0 !== ee) {
          if (!ee || "object" !== typeof ee) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const Qe = Object.keys(le.f);
          if (null != ee.primaries && !Qe.includes(ee.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${Qe.join(", ")}.`);
          const je = Object.keys(le.y);
          if (null != ee.transfer && !je.includes(ee.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${je.join(", ")}.`);
          const Me = Object.keys(le.p);
          if (null != ee.matrix && !Me.includes(ee.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${Me.join(", ")}.`);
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
    const pe = ee => "undefined" !== typeof VideoFrame && ee instanceof VideoFrame,
      ce = (ee, Qe, je) => {
        const Me = Math.min(ee.left, Qe),
          ae = Math.min(ee.top, je),
          Re = Math.min(ee.width, Qe - Me),
          ne = Math.min(ee.height, je - ae);
        return (0, le.M)(Re >= 0), (0, le.M)(ne >= 0), {
          left: Me,
          top: ae,
          width: Re,
          height: ne
        }
      },
      ve = (ee, Qe) => {
        if (!ee || "object" !== typeof ee) throw new TypeError(Qe + "crop, when provided, must be an object.");
        if (!Number.isInteger(ee.left) || ee.left < 0) throw new TypeError(Qe + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(ee.top) || ee.top < 0) throw new TypeError(Qe + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(ee.width) || ee.width < 0) throw new TypeError(Qe + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(ee.height) || ee.height < 0) throw new TypeError(Qe + "crop.height must be a non-negative integer.")
      },
      Se = ee => {
        if (!ee || "object" !== typeof ee) throw new TypeError("options must be an object.");
        if (void 0 !== ee.colorSpace && !["display-p3", "srgb"].includes(ee.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== ee.format && "string" !== typeof ee.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== ee.layout) {
          if (!Array.isArray(ee.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const Qe of ee.layout) {
            if (!Qe || "object" !== typeof Qe) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(Qe.offset) || Qe.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(Qe.stride) || Qe.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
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
      he = (ee, Qe, je) => {
        const le = Ge(ee),
          Me = [];
        let ae = 0;
        for (const Re of le) {
          const ee = Math.ceil(Qe / Re.widthDivisor),
            le = Math.ceil(je / Re.heightDivisor),
            ne = ee * Re.sampleBytes,
            Ye = ne * le;
          Me.push({
            offset: ae,
            stride: ne
          }), ae += Ye
        }
        return Me
      },
      Ge = ee => {
        const Qe = (ee, Qe, je, le, Me) => {
          const ae = [{
            sampleBytes: ee,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: Qe,
            widthDivisor: je,
            heightDivisor: le
          }, {
            sampleBytes: Qe,
            widthDivisor: je,
            heightDivisor: le
          }];
          return Me && ae.push({
            sampleBytes: ee,
            widthDivisor: 1,
            heightDivisor: 1
          }), ae
        };
        switch (ee) {
          case "I420":
            return Qe(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return Qe(2, 2, 2, 2, !1);
          case "I420A":
            return Qe(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return Qe(2, 2, 2, 2, !0);
          case "I422":
            return Qe(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return Qe(2, 2, 2, 1, !1);
          case "I422A":
            return Qe(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return Qe(2, 2, 2, 1, !0);
          case "I444":
            return Qe(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return Qe(2, 2, 1, 1, !1);
          case "I444A":
            return Qe(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return Qe(2, 2, 1, 1, !0);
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
            (0, le.K)(ee), (0, le.M)(!1)
        }
      },
      Fe = (ee, Qe) => {
        const je = {
            left: 0,
            top: 0,
            width: ee.codedWidth,
            height: ee.codedHeight
          },
          le = Qe.rect,
          Me = ge(je, le, ee.codedWidth, ee.codedHeight, ee.format),
          ae = Qe.layout;
        let Re;
        if (Qe.format && Qe.format !== ee.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(Qe.format)) throw new Error("NotSupportedError: Invalid destination format.");
          Re = Qe.format
        } else Re = ee.format;
        return Be(Me, Re, ae)
      },
      ge = (ee, Qe, je, le, Me) => {
        const ae = {
          ...ee
        };
        if (void 0 !== Qe) {
          if (0 === Qe.width || 0 === Qe.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((Qe.x || 0) + (Qe.width || 0) > je) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((Qe.y || 0) + (Qe.height || 0) > le) throw new TypeError("visibleRect exceeds codedHeight.");
          ae.x = Qe.x || 0, ae.y = Qe.y || 0, ae.width = Qe.width || 0, ae.height = Qe.height || 0
        }
        if (!te(Me, ae)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return ae
      },
      te = (ee, Qe) => {
        if (null === ee) return !0;
        const je = Ge(ee);
        for (let le = 0; le < je.length; le++) {
          const ee = je[le],
            Me = ee.widthDivisor,
            ae = ee.heightDivisor;
          if ((Qe.x || 0) % Me !== 0) return !1;
          if ((Qe.y || 0) % ae !== 0) return !1
        }
        return !0
      },
      Be = (ee, Qe, je) => {
        const le = Ge(Qe),
          Me = le.length;
        if (void 0 !== je && je.length !== Me) throw new TypeError(`Layout must have ${Me} planes.`);
        let ae = 0;
        const Re = [],
          ne = [];
        for (let Ye = 0; Ye < Me; Ye++) {
          const Qe = le[Ye],
            Me = Qe.sampleBytes,
            re = Qe.widthDivisor,
            oe = Qe.heightDivisor,
            Ke = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (Ke.sourceTop = Math.ceil(Math.trunc(ee.y || 0) / oe), Ke.sourceHeight = Math.ceil(Math.trunc(ee.height || 0) / oe), Ke.sourceLeftBytes = Math.floor(Math.trunc(ee.x || 0) / re) * Me, Ke.sourceWidthBytes = Math.floor(Math.trunc(ee.width || 0) / re) * Me, void 0 !== je) {
            const ee = je[Ye];
            if (ee.stride < Ke.sourceWidthBytes) throw new TypeError(`Stride for plane ${Ye} is too small.`);
            Ke.destinationOffset = ee.offset, Ke.destinationStride = ee.stride
          } else Ke.destinationOffset = ae, Ke.destinationStride = Ke.sourceWidthBytes;
          const ie = Ke.destinationStride * Ke.sourceHeight + Ke.destinationOffset;
          if (ie > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          ne.push(ie), ae = Math.max(ae, ie);
          for (let ee = 0; ee < Ye; ee++) {
            const Qe = Re[ee];
            if (!(ne[Ye] <= Qe.destinationOffset || ne[ee] <= Ke.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          Re.push(Ke)
        }
        return {
          allocationSize: ae,
          computedLayouts: Re
        }
      },
      ze = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class Le {
      constructor() {
        this._referenceCount = 0
      }
    }
    class Te {
      get microsecondTimestamp() {
        return Math.trunc(le.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(le.w * this.duration)
      }
      constructor(ee) {
        if (this._closed = !1, Ce(ee)) {
          if (null === ee.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = ee, this.format = ee.format, this.sampleRate = ee.sampleRate, this.numberOfFrames = ee.numberOfFrames, this.numberOfChannels = ee.numberOfChannels, this.timestamp = ee.timestamp / 1e6, this.duration = ee.numberOfFrames / ee.sampleRate
        } else if (ee instanceof Le) {
          if (this._data = ee, ee._referenceCount++, this.format = ee.getFormat(), !ze.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = ee.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = ee.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = ee.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = ee.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!ee || "object" !== typeof ee) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!ze.has(ee.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(ee.sampleRate) || ee.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(ee.numberOfChannels) || 0 === ee.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(ee?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const Qe = ee.data.byteLength / (Ue(ee.format) * ee.numberOfChannels);
          if (!Number.isInteger(Qe)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let je;
          if (this.format = ee.format, this.sampleRate = ee.sampleRate, this.numberOfFrames = Qe, this.numberOfChannels = ee.numberOfChannels, this.timestamp = ee.timestamp, this.duration = Qe / ee.sampleRate, ee.data instanceof ArrayBuffer) je = new Uint8Array(ee.data);
          else {
            if (!ArrayBuffer.isView(ee.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            je = new Uint8Array(ee.data.buffer, ee.data.byteOffset, ee.data.byteLength)
          }
          const le = this.numberOfFrames * this.numberOfChannels * Ue(this.format);
          if (je.byteLength < le) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = je
        }
        re?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(ee) {
        if (!ee || "object" !== typeof ee) throw new TypeError("options must be an object.");
        if (!Number.isInteger(ee.planeIndex) || ee.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== ee.format && !ze.has(ee.format)) throw new TypeError("Invalid format.");
        if (void 0 !== ee.frameOffset && (!Number.isInteger(ee.frameOffset) || ee.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== ee.frameCount && (!Number.isInteger(ee.frameCount) || ee.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const Qe = ee.format ?? this.format,
          je = ee.frameOffset ?? 0;
        if (je >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const le = void 0 !== ee.frameCount ? ee.frameCount : this.numberOfFrames - je;
        if (le > this.numberOfFrames - je) throw new RangeError("frameCount out of range");
        const Me = Ue(Qe),
          ae = qe(Qe);
        if (ae && ee.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!ae && 0 !== ee.planeIndex) throw new RangeError("planeIndex out of range");
        return (ae ? le : le * this.numberOfChannels) * Me
      }
      copyTo(ee, Qe) {
        if (!(0, le.Db)(ee)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!Qe || "object" !== typeof Qe) throw new TypeError("options must be an object.");
        if (!Number.isInteger(Qe.planeIndex) || Qe.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== Qe.format && !ze.has(Qe.format)) throw new TypeError("Invalid format.");
        if (void 0 !== Qe.frameOffset && (!Number.isInteger(Qe.frameOffset) || Qe.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== Qe.frameCount && (!Number.isInteger(Qe.frameCount) || Qe.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: je,
          frameCount: Me,
          frameOffset: ae
        } = Qe;
        let {
          planeIndex: Re
        } = Qe, ne = this.format;
        const Ye = je ?? this.format;
        if (!Ye) throw new Error("Destination format not determined");
        const re = this.numberOfFrames,
          oe = this.numberOfChannels,
          Ke = ae ?? 0;
        if (Ke >= re) throw new RangeError("frameOffset out of range");
        const ie = void 0 !== Me ? Me : re - Ke;
        if (ie > re - Ke) throw new RangeError("frameCount out of range");
        const Ae = Ue(Ye),
          we = qe(Ye);
        if (we && Re >= oe) throw new RangeError("planeIndex out of range");
        if (!we && 0 !== Re) throw new RangeError("planeIndex out of range");
        const fe = (we ? ie : ie * oe) * Ae;
        if (ee.byteLength < fe) throw new RangeError("Destination buffer is too small");
        const Ne = (0, le.sd)(ee),
          Pe = We(Ye);
        if (Ce(this._data)) {
          if ((0, le.ac)() && oe > 2 && Ye !== ne) return void Ie(this._data, Ne, ne, Ye, oe, Re, Ke, ie);
          try {
            return void this._data.copyTo(ee, {
              planeIndex: Re,
              frameOffset: Ke,
              frameCount: ie,
              format: Ye
            })
          } catch (he) {
            if ("f32-planar" === Ye) throw he;
            ne = "f32-planar"
          }
        }
        const me = Je(ne),
          pe = Ue(ne),
          ce = qe(ne);
        let ve;
        if (this._data instanceof Le) {
          const ee = ee => {
            const Qe = this._data.getDataPlane(ee);
            if (!(Qe instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const je = re * pe * (ce ? 1 : oe);
            if (Qe.byteLength !== je) throw new TypeError(`Data plane ${ee} has invalid size. Expected exactly ${je} bytes, got ${Qe.byteLength} bytes.`);
            return Qe
          };
          if (ce)
            if (we) ve = ee(Re), Re = 0;
            else {
              ve = new Uint8Array(re * pe * oe);
              for (let Qe = 0; Qe < oe; Qe++) {
                const je = ee(Qe);
                ve.set(je, Qe * re * pe)
              }
            }
          else ve = ee(0)
        } else if (this._data instanceof Uint8Array) ve = this._data;
        else if ((0, le.M)("f32-planar" === ne), we) ve = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: Re
        })), this._data.copyTo(ve, {
          format: "f32-planar",
          planeIndex: Re
        }), Re = 0;
        else {
          ve = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * oe);
          for (let ee = 0; ee < oe; ee++) this._data.copyTo(ve.subarray(ee * re * pe, (ee + 1) * re * pe), {
            format: "f32-planar",
            planeIndex: ee
          })
        }
        const Se = (0, le.sd)(ve);
        for (let le = 0; le < ie; le++)
          if (we) {
            let ee;
            ee = ce ? (Re * re + (le + Ke)) * pe : ((le + Ke) * oe + Re) * pe;
            Pe(Ne, le * Ae, me(Se, ee))
          } else
            for (let ee = 0; ee < oe; ee++) {
              let Qe;
              Qe = ce ? (ee * re + (le + Ke)) * pe : ((le + Ke) * oe + ee) * pe;
              Pe(Ne, (le * oe + ee) * Ae, me(Se, Qe))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof Le) {
          const ee = new Te(this._data);
          return ee.setTimestamp(this.timestamp), ee
        }
        if (Ce(this._data)) {
          const ee = new Te(this._data.clone());
          return ee.setTimestamp(this.timestamp), ee
        }
        return new Te({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(ee) || ee < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(Qe) || Qe < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (ee > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (Qe > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (Qe < ee) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const je = Qe - ee,
          le = Ue(this.format);
        let Me;
        if (qe(this.format)) {
          const Qe = je * le;
          if (Me = new Uint8Array(Qe * this.numberOfChannels), je > 0)
            for (let le = 0; le < this.numberOfChannels; le++) this.copyTo(Me.subarray(le * Qe, (le + 1) * Qe), {
              planeIndex: le,
              format: this.format,
              frameOffset: ee,
              frameCount: je
            })
        } else Me = new Uint8Array(je * this.numberOfChannels * le), je > 0 && this.copyTo(Me, {
          planeIndex: 0,
          format: this.format,
          frameOffset: ee,
          frameCount: je
        });
        return new Te({
          data: Me,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + ee / this.sampleRate
        })
      }
      close() {
        this._closed || (re?.unregister(this), this._data instanceof Le ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : Ce(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof Le ? this._createAudioDataFromData() : Ce(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (qe(this.format)) {
          const ee = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            Qe = new ArrayBuffer(ee * this.numberOfChannels);
          for (let je = 0; je < this.numberOfChannels; je++) this.copyTo(new Uint8Array(Qe, je * ee, ee), {
            planeIndex: je,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: Qe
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
          Qe = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let je = 0; je < this.numberOfChannels; je++) this.copyTo(Qe, {
          planeIndex: je,
          format: "f32-planar"
        }), ee.copyToChannel(Qe, je);
        return ee
      }
      setTimestamp(ee) {
        if (!Number.isFinite(ee)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = ee
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(ee, Qe) {
        if (!(ee instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const je = ee.numberOfChannels,
          le = ee.sampleRate,
          Me = ee.length,
          ae = Math.floor(24e4 / je);
        let Re = 0,
          ne = Me;
        for (; ne > 0;) {
          const Me = Math.min(ae, ne),
            Ye = new Float32Array(je * Me);
          for (let Qe = 0; Qe < je; Qe++) ee.copyFromChannel(Ye.subarray(Qe * Me, (Qe + 1) * Me), Qe, Re);
          yield new Te({
            format: "f32-planar",
            sampleRate: le,
            numberOfFrames: Me,
            numberOfChannels: je,
            timestamp: Qe + Re / le,
            data: Ye
          }), Re += Me, ne -= Me
        }
      }
      static fromAudioBuffer(ee, Qe) {
        if (!(ee instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const je = ee.numberOfChannels,
          le = ee.sampleRate,
          Me = ee.length,
          ae = Math.floor(24e4 / je);
        let Re = 0,
          ne = Me;
        const Ye = [];
        for (; ne > 0;) {
          const Me = Math.min(ae, ne),
            re = new Float32Array(je * Me);
          for (let Qe = 0; Qe < je; Qe++) ee.copyFromChannel(re.subarray(Qe * Me, (Qe + 1) * Me), Qe, Re);
          const oe = new Te({
            format: "f32-planar",
            sampleRate: le,
            numberOfFrames: Me,
            numberOfChannels: je,
            timestamp: Qe + Re / le,
            data: re
          });
          Ye.push(oe), Re += Me, ne -= Me
        }
        return Ye
      }
    }
    const Ue = ee => {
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
      qe = ee => {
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
      Je = ee => {
        switch (ee) {
          case "u8":
          case "u8-planar":
            return (ee, Qe) => (ee.getUint8(Qe) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (ee, Qe) => ee.getInt16(Qe, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (ee, Qe) => ee.getInt32(Qe, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (ee, Qe) => ee.getFloat32(Qe, !0)
        }
      },
      We = ee => {
        switch (ee) {
          case "u8":
          case "u8-planar":
            return (ee, Qe, je) => ee.setUint8(Qe, (0, le.Z)(Math.round(128 * je) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (ee, Qe, je) => ee.setInt16(Qe, (0, le.Z)(Math.round(32768 * je), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (ee, Qe, je) => ee.setInt32(Qe, (0, le.Z)(Math.round(2147483648 * je), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (ee, Qe, je) => ee.setFloat32(Qe, je, !0)
        }
      },
      Ce = ee => "undefined" !== typeof AudioData && ee instanceof AudioData,
      ye = ee => {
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
      Ie = (ee, Qe, je, Me, ae, Re, ne, Ye) => {
        const re = Je(je),
          oe = We(Me),
          Ke = Ue(je),
          ie = Ue(Me),
          Ae = qe(je);
        if (qe(Me))
          if (Ae) {
            const Me = new ArrayBuffer(Ye * Ke),
              ae = (0, le.sd)(Me);
            ee.copyTo(Me, {
              planeIndex: Re,
              frameOffset: ne,
              frameCount: Ye,
              format: je
            });
            for (let ee = 0; ee < Ye; ee++) {
              oe(Qe, ee * ie, re(ae, ee * Ke))
            }
          } else {
            const Me = new ArrayBuffer(Ye * ae * Ke),
              Ae = (0, le.sd)(Me);
            ee.copyTo(Me, {
              planeIndex: 0,
              frameOffset: ne,
              frameCount: Ye,
              format: je
            });
            for (let ee = 0; ee < Ye; ee++) {
              oe(Qe, ee * ie, re(Ae, (ee * ae + Re) * Ke))
            }
          }
        else if (Ae) {
          const Me = new ArrayBuffer(Ye * Ke),
            Re = (0, le.sd)(Me);
          for (let le = 0; le < ae; le++) {
            ee.copyTo(Me, {
              planeIndex: le,
              frameOffset: ne,
              frameCount: Ye,
              format: je
            });
            for (let ee = 0; ee < Ye; ee++) {
              oe(Qe, (ee * ae + le) * ie, re(Re, ee * Ke))
            }
          }
        } else {
          const Me = new ArrayBuffer(Ye * ae * Ke),
            Re = (0, le.sd)(Me);
          ee.copyTo(Me, {
            planeIndex: 0,
            frameOffset: ne,
            frameCount: Ye,
            format: je
          });
          for (let ee = 0; ee < Ye; ee++)
            for (let je = 0; je < ae; je++) {
              const le = ee * ae + je;
              oe(Qe, le * ie, re(Re, le * Ke))
            }
        }
      },
      He = (ee, Qe) => {
        const je = ee.allocationSize({
            format: Qe,
            planeIndex: 0
          }),
          le = new ArrayBuffer(je);
        return ee.copyTo(le, {
          format: Qe,
          planeIndex: 0
        }), new Te({
          data: le,
          format: Qe,
          numberOfChannels: ee.numberOfChannels,
          sampleRate: ee.sampleRate,
          timestamp: ee.timestamp,
          duration: ee.duration
        })
      }
  },
  44073: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Re,
      c: () => re,
      d: () => ae,
      g: () => Ye
    });
    const le = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      Me = /^WEBVTT(.|\n)*?\n{2}/,
      ae = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class Re {
      constructor(ee) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = ee
      }
      parse(ee) {
        let Qe;
        if (ee = ee.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), le.lastIndex = 0, !this.preambleText) {
          if (!Me.test(ee)) throw new Error("WebVTT preamble incorrect.");
          Qe = le.exec(ee);
          const je = ee.slice(0, Qe?.index ?? ee.length).trimEnd();
          if (!je) throw new Error("No WebVTT preamble provided.");
          this.preambleText = je, Qe && (ee = ee.slice(Qe.index), le.lastIndex = 0)
        }
        for (; Qe = le.exec(ee);) {
          const je = ee.slice(0, Qe.index),
            Me = Qe[1],
            ae = Qe.index + Qe[0].length,
            Re = ee.indexOf("\n", ae) + 1,
            ne = ee.slice(ae, Re).trim();
          let re = ee.indexOf("\n\n", ae); - 1 === re && (re = ee.length);
          const oe = Ye(Qe[2]),
            Ke = Ye(Qe[3]) - oe,
            ie = ee.slice(Re, re).trim();
          ee = ee.slice(re).trimStart(), le.lastIndex = 0;
          const Ae = {
              timestamp: oe / 1e3,
              duration: Ke / 1e3,
              text: ie,
              identifier: Me,
              settings: ne,
              notes: je
            },
            we = {};
          this.preambleEmitted || (we.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(Ae, we)
        }
      }
    }
    const ne = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      Ye = ee => {
        const Qe = ne.exec(ee);
        if (!Qe) throw new Error("Expected match.");
        return 36e5 * Number(Qe[1] || "0") + 6e4 * Number(Qe[2]) + 1e3 * Number(Qe[3]) + Number(Qe[4])
      },
      re = ee => {
        const Qe = Math.floor(ee / 36e5),
          je = Math.floor(ee % 36e5 / 6e4),
          le = Math.floor(ee % 6e4 / 1e3),
          Me = ee % 1e3;
        return Qe.toString().padStart(2, "0") + ":" + je.toString().padStart(2, "0") + ":" + le.toString().padStart(2, "0") + "." + Me.toString().padStart(3, "0")
      }
  },
  44084: (ee, Qe, je) => {
    var le;
    je.d(Qe, {
      e: () => re,
      f: () => oe,
      i: () => ie,
      l: () => Re
    });
    var Me = je(44088),
      ae = je(44017);
    "undefined" !== typeof(le || (le = je.t(Me, 2))) && (le || (le = je.t(Me, 2)));
    class Re extends ae.j {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(ee) {
        !1 !== this._monotonicity && (this._monotonicity = ee)
      }
      _dispatchWrite(ee, Qe) {
        this.onwrite?.(ee, Qe), this._emit("write", {
          start: ee,
          end: Qe
        })
      }
      slice(ee) {
        if (!Number.isInteger(ee) || ee < 0) throw new TypeError("offset must be a non-negative integer.");
        return new Ke(this, ee)
      }
    }
    const ne = 65536,
      Ye = 2 ** 32;
    class re extends Re {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !ee || "object" !== typeof ee) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== ee.onFinalize && "function" !== typeof ee.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = ee, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(ne, {
            maxByteLength: Ye
          })
        } catch {
          this._buffer = new ArrayBuffer(ne), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(ne);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(ee) {
        let Qe = this._buffer.byteLength;
        for (; Qe < ee;) Qe *= 2;
        if (Qe !== this._buffer.byteLength) {
          if (Qe > Ye) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(Qe);
          else {
            const ee = new ArrayBuffer(Qe),
              je = new Uint8Array(ee);
            je.set(this._bytes, 0), this._buffer = ee, this._bytes = je
          }
        }
      }
      _start() {}
      _write(ee, Qe) {
        this._ensureSize(Qe + ee.byteLength), this._bytes.set(ee, Qe), this._maxPos = Math.max(this._maxPos, Qe + ee.byteLength), this._dispatchWrite(Qe, Qe + ee.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(ee, Qe) {
        return this._bytes.slice(ee, Qe)
      }
    }
    class oe extends Re {
      _start() {}
      _write(ee, Qe) {
        this._dispatchWrite(Qe, Qe + ee.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class Ke extends Re {
      constructor(ee, Qe) {
        super(), this._baseTarget = ee, this._offset = Qe
      }
      _start() {}
      _write(ee, Qe) {
        this._baseTarget._write(ee, this._offset + Qe), this._dispatchWrite(Qe, Qe + ee.byteLength)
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
    class ie {
      constructor(ee, Qe) {
        if (this.rootPath = ee, this.getTarget = Qe, "string" !== typeof ee) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof Qe) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  44064: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le
    });
    const le = "Mediabunny v1.61.3"
  },
  44080: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Me
    });
    var le = je(44017);
    class Me {
      constructor(ee, Qe) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, ee._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = ee, ee._setMonotonicity(Qe), ee._writerAcquired = !0
      }
      start() {
        (0, le.M)(!this.started), this.target._start(), this.started = !0
      }
      write(ee) {
        (0, le.M)(this.started && !this.finalized), this.maybeTrackWrites(ee), this.target._write(ee, this.pos), this.pos += ee.byteLength
      }
      seek(ee) {
        this.pos = ee
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, le.M)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, le.M)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(ee) {
        if (!this.trackedWrites) return;
        let Qe = this.getPos();
        if (Qe < this.trackedStart) {
          if (Qe + ee.byteLength <= this.trackedStart) return;
          ee = ee.subarray(this.trackedStart - Qe), Qe = 0
        }
        const je = Qe + ee.byteLength - this.trackedStart;
        let le = this.trackedWrites.byteLength;
        for (; le < je;) le *= 2;
        if (le !== this.trackedWrites.byteLength) {
          const ee = new Uint8Array(le);
          ee.set(this.trackedWrites, 0), this.trackedWrites = ee
        }
        this.trackedWrites.set(ee, Qe - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, Qe + ee.byteLength)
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