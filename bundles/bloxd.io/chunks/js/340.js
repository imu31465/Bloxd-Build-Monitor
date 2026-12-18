/*! For license information please see wnn0nb.340.bb517da9.chunk.js.LICENSE.txt */
export const id = 340;
export const ids = [340];
export const modules = {
  45303: ee => {
    ee.exports = function(ee) {
      return null != ee && null != ee.constructor && "function" === typeof ee.constructor.isBuffer && ee.constructor.isBuffer(ee)
    }
  },
  45291: (ee, Pe, Ne) => {
    var Me = Ne(45295),
      qe = Ne(45301),
      ye = Ne(45303);
    Ne.g.__TYPEDARRAY_POOL || (Ne.g.__TYPEDARRAY_POOL = {
      UINT8: qe([32, 0]),
      UINT16: qe([32, 0]),
      UINT32: qe([32, 0]),
      INT8: qe([32, 0]),
      INT16: qe([32, 0]),
      INT32: qe([32, 0]),
      FLOAT: qe([32, 0]),
      DOUBLE: qe([32, 0]),
      DATA: qe([32, 0]),
      UINT8C: qe([32, 0]),
      BUFFER: qe([32, 0])
    });
    var Ye = "undefined" !== typeof Uint8ClampedArray,
      te = Ne.g.__TYPEDARRAY_POOL;
    te.UINT8C || (te.UINT8C = qe([32, 0])), te.BUFFER || (te.BUFFER = qe([32, 0]));
    var le = te.DATA,
      se = te.BUFFER;

    function Qe(ee) {
      if (ee) {
        var Pe = ee.length || ee.byteLength,
          Ne = Me.log2(Pe);
        le[Ne].push(ee)
      }
    }

    function xe(ee) {
      ee = Me.nextPow2(ee);
      var Pe = Me.log2(ee),
        Ne = le[Pe];
      return Ne.length > 0 ? Ne.pop() : new ArrayBuffer(ee)
    }

    function Re(ee) {
      return new Uint8Array(xe(ee), 0, ee)
    }

    function Le(ee) {
      return new Uint16Array(xe(2 * ee), 0, ee)
    }

    function me(ee) {
      return new Uint32Array(xe(4 * ee), 0, ee)
    }

    function he(ee) {
      return new Int8Array(xe(ee), 0, ee)
    }

    function ue(ee) {
      return new Int16Array(xe(2 * ee), 0, ee)
    }

    function He(ee) {
      return new Int32Array(xe(4 * ee), 0, ee)
    }

    function Xe(ee) {
      return new Float32Array(xe(4 * ee), 0, ee)
    }

    function de(ee) {
      return new Float64Array(xe(8 * ee), 0, ee)
    }

    function Ve(ee) {
      return Ye ? new Uint8ClampedArray(xe(ee), 0, ee) : Re(ee)
    }

    function Fe(ee) {
      return new DataView(xe(ee), 0, ee)
    }
    Pe.free = function(ee) {
      if (ye(ee)) se[Me.log2(ee.length)].push(ee);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(ee) && (ee = ee.buffer), !ee) return;
        var Pe = ee.length || ee.byteLength,
          Ne = 0 | Me.log2(Pe);
        le[Ne].push(ee)
      }
    }, Pe.freeUint8 = Pe.freeUint16 = Pe.freeUint32 = Pe.freeInt8 = Pe.freeInt16 = Pe.freeInt32 = Pe.freeFloat32 = Pe.freeFloat = Pe.freeFloat64 = Pe.freeDouble = Pe.freeUint8Clamped = Pe.freeDataView = function(ee) {
      Qe(ee.buffer)
    }, Pe.freeArrayBuffer = Qe, Pe.freeBuffer = function(ee) {
      se[Me.log2(ee.length)].push(ee)
    }, Pe.malloc = function(ee, Pe) {
      if (void 0 === Pe || "arraybuffer" === Pe) return xe(ee);
      switch (Pe) {
        case "uint8":
          return Re(ee);
        case "uint16":
          return Le(ee);
        case "uint32":
          return me(ee);
        case "int8":
          return he(ee);
        case "int16":
          return ue(ee);
        case "int32":
          return He(ee);
        case "float":
        case "float32":
          return Xe(ee);
        case "double":
        case "float64":
          return de(ee);
        case "uint8_clamped":
          return Ve(ee);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return Fe(ee);
        default:
          return null
      }
      return null
    }, Pe.mallocArrayBuffer = xe, Pe.mallocUint8 = Re, Pe.mallocUint16 = Le, Pe.mallocUint32 = me, Pe.mallocInt8 = he, Pe.mallocInt16 = ue, Pe.mallocInt32 = He, Pe.mallocFloat32 = Pe.mallocFloat = Xe, Pe.mallocFloat64 = Pe.mallocDouble = de, Pe.mallocUint8Clamped = Ve, Pe.mallocDataView = Fe, Pe.clearCache = function() {
      for (var ee = 0; ee < 32; ++ee) te.UINT8[ee].length = 0, te.UINT16[ee].length = 0, te.UINT32[ee].length = 0, te.INT8[ee].length = 0, te.INT16[ee].length = 0, te.INT32[ee].length = 0, te.FLOAT[ee].length = 0, te.DOUBLE[ee].length = 0, te.UINT8C[ee].length = 0, le[ee].length = 0, se[ee].length = 0
    }
  },
  45295: (ee, Pe) => {
    function Ne(ee) {
      var Pe = 32;
      return (ee &= -ee) && Pe--, 65535 & ee && (Pe -= 16), 16711935 & ee && (Pe -= 8), 252645135 & ee && (Pe -= 4), 858993459 & ee && (Pe -= 2), 1431655765 & ee && (Pe -= 1), Pe
    }
    Pe.INT_BITS = 32, Pe.INT_MAX = 2147483647, Pe.INT_MIN = -1 << 31, Pe.sign = function(ee) {
      return (ee > 0) - (ee < 0)
    }, Pe.abs = function(ee) {
      var Pe = ee >> 31;
      return (ee ^ Pe) - Pe
    }, Pe.min = function(ee, Pe) {
      return Pe ^ (ee ^ Pe) & -(ee < Pe)
    }, Pe.max = function(ee, Pe) {
      return ee ^ (ee ^ Pe) & -(ee < Pe)
    }, Pe.isPow2 = function(ee) {
      return !(ee & ee - 1) && !!ee
    }, Pe.log2 = function(ee) {
      var Pe, Ne;
      return Pe = (ee > 65535) << 4, Pe |= Ne = ((ee >>>= Pe) > 255) << 3, Pe |= Ne = ((ee >>>= Ne) > 15) << 2, (Pe |= Ne = ((ee >>>= Ne) > 3) << 1) | (ee >>>= Ne) >> 1
    }, Pe.log10 = function(ee) {
      return ee >= 1e9 ? 9 : ee >= 1e8 ? 8 : ee >= 1e7 ? 7 : ee >= 1e6 ? 6 : ee >= 1e5 ? 5 : ee >= 1e4 ? 4 : ee >= 1e3 ? 3 : ee >= 100 ? 2 : ee >= 10 ? 1 : 0
    }, Pe.popCount = function(ee) {
      return 16843009 * ((ee = (858993459 & (ee -= ee >>> 1 & 1431655765)) + (ee >>> 2 & 858993459)) + (ee >>> 4) & 252645135) >>> 24
    }, Pe.countTrailingZeros = Ne, Pe.nextPow2 = function(ee) {
      return ee += 0 === ee, --ee, ee |= ee >>> 1, ee |= ee >>> 2, ee |= ee >>> 4, ee |= ee >>> 8, (ee |= ee >>> 16) + 1
    }, Pe.prevPow2 = function(ee) {
      return ee |= ee >>> 1, ee |= ee >>> 2, ee |= ee >>> 4, ee |= ee >>> 8, (ee |= ee >>> 16) - (ee >>> 1)
    }, Pe.parity = function(ee) {
      return ee ^= ee >>> 16, ee ^= ee >>> 8, ee ^= ee >>> 4, 27030 >>> (ee &= 15) & 1
    };
    var Me = new Array(256);
    ! function(ee) {
      for (var Pe = 0; Pe < 256; ++Pe) {
        var Ne = Pe,
          Me = Pe,
          qe = 7;
        for (Ne >>>= 1; Ne; Ne >>>= 1) Me <<= 1, Me |= 1 & Ne, --qe;
        ee[Pe] = Me << qe & 255
      }
    }(Me), Pe.reverse = function(ee) {
      return Me[255 & ee] << 24 | Me[ee >>> 8 & 255] << 16 | Me[ee >>> 16 & 255] << 8 | Me[ee >>> 24 & 255]
    }, Pe.interleave2 = function(ee, Pe) {
      return (ee = 1431655765 & ((ee = 858993459 & ((ee = 252645135 & ((ee = 16711935 & ((ee &= 65535) | ee << 8)) | ee << 4)) | ee << 2)) | ee << 1)) | (Pe = 1431655765 & ((Pe = 858993459 & ((Pe = 252645135 & ((Pe = 16711935 & ((Pe &= 65535) | Pe << 8)) | Pe << 4)) | Pe << 2)) | Pe << 1)) << 1
    }, Pe.deinterleave2 = function(ee, Pe) {
      return (ee = 65535 & ((ee = 16711935 & ((ee = 252645135 & ((ee = 858993459 & ((ee = ee >>> Pe & 1431655765) | ee >>> 1)) | ee >>> 2)) | ee >>> 4)) | ee >>> 16)) << 16 >> 16
    }, Pe.interleave3 = function(ee, Pe, Ne) {
      return ee = 1227133513 & ((ee = 3272356035 & ((ee = 251719695 & ((ee = 4278190335 & ((ee &= 1023) | ee << 16)) | ee << 8)) | ee << 4)) | ee << 2), (ee |= (Pe = 1227133513 & ((Pe = 3272356035 & ((Pe = 251719695 & ((Pe = 4278190335 & ((Pe &= 1023) | Pe << 16)) | Pe << 8)) | Pe << 4)) | Pe << 2)) << 1) | (Ne = 1227133513 & ((Ne = 3272356035 & ((Ne = 251719695 & ((Ne = 4278190335 & ((Ne &= 1023) | Ne << 16)) | Ne << 8)) | Ne << 4)) | Ne << 2)) << 2
    }, Pe.deinterleave3 = function(ee, Pe) {
      return (ee = 1023 & ((ee = 4278190335 & ((ee = 251719695 & ((ee = 3272356035 & ((ee = ee >>> Pe & 1227133513) | ee >>> 2)) | ee >>> 4)) | ee >>> 8)) | ee >>> 16)) << 22 >> 22
    }, Pe.nextCombination = function(ee) {
      var Pe = ee | ee - 1;
      return Pe + 1 | (~Pe & -~Pe) - 1 >>> Ne(ee) + 1
    }
  },
  45282: (ee, Pe, Ne) => {
    ee.exports = function(ee, Pe, Ne) {
      switch (arguments.length) {
        case 1:
          return Me = [], se(qe = ee, qe, Qe, !0), Me;
        case 2:
          return "function" === typeof Pe ? se(ee, ee, Pe, !0) : function(ee, Pe) {
            return Me = [], se(ee, Pe, Qe, !1), Me
          }(ee, Pe);
        case 3:
          return se(ee, Pe, Ne, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var qe
    };
    var Me, qe = Ne(45291),
      ye = Ne(45310),
      Ye = Ne(45319);

    function te(ee, Pe) {
      for (var Ne = 0; Ne < ee; ++Ne)
        if (!(Pe[Ne] <= Pe[Ne + ee])) return !0;
      return !1
    }

    function le(ee, Pe, Ne, Me) {
      for (var qe = 0, ye = 0, Ye = 0, le = ee.length; Ye < le; ++Ye) {
        var se = ee[Ye];
        if (!te(Pe, se)) {
          for (var Qe = 0; Qe < 2 * Pe; ++Qe) Ne[qe++] = se[Qe];
          Me[ye++] = Ye
        }
      }
      return ye
    }

    function se(ee, Pe, Ne, Me) {
      var te = ee.length,
        se = Pe.length;
      if (!(te <= 0 || se <= 0)) {
        var Qe = ee[0].length >>> 1;
        if (!(Qe <= 0)) {
          var xe, Re = qe.mallocDouble(2 * Qe * te),
            Le = qe.mallocInt32(te);
          if ((te = le(ee, Qe, Re, Le)) > 0) {
            if (1 === Qe && Me) ye.init(te), xe = ye.sweepComplete(Qe, Ne, 0, te, Re, Le, 0, te, Re, Le);
            else {
              var me = qe.mallocDouble(2 * Qe * se),
                he = qe.mallocInt32(se);
              (se = le(Pe, Qe, me, he)) > 0 && (ye.init(te + se), xe = 1 === Qe ? ye.sweepBipartite(Qe, Ne, 0, te, Re, Le, 0, se, me, he) : Ye(Qe, Ne, Me, te, Re, Le, se, me, he), qe.free(me), qe.free(he))
            }
            qe.free(Re), qe.free(Le)
          }
          return xe
        }
      }
    }

    function Qe(ee, Pe) {
      Me.push([ee, Pe])
    }
  },
  45323: (ee, Pe) => {
    var Ne = "d",
      Me = "ax",
      qe = "fp",
      ye = "es",
      Ye = "rs",
      te = "re",
      le = "rb",
      se = "bs",
      Qe = "be",
      xe = "bb",
      Re = [Ne, Me, "vv", Ye, te, le, "ri", se, Qe, xe, "bi"];

    function Le(ee) {
      var Pe = "bruteForce" + (ee ? "Full" : "Partial"),
        Me = [],
        Ye = Re.slice();
      ee || Ye.splice(3, 0, qe);
      var te = ["function " + Pe + "(" + Ye.join() + "){"];

      function le(Pe, qe) {
        var Ye = function(ee, Pe, Me) {
          var qe = "bruteForce" + (ee ? "Red" : "Blue") + (Pe ? "Flip" : "") + (Me ? "Full" : ""),
            Ye = ["function ", qe, "(", Re.join(), "){", "var ", ye, "=2*", Ne, ";"],
            te = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            le = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (Me ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return ee ? Ye.push(te, "Q", ":", le) : Ye.push(le, "Q", ":", te), Me ? Ye.push("if(y1<x0||x1<y0)continue;") : Pe ? Ye.push("if(y0<=x0||x1<y0)continue;") : Ye.push("if(y0<x0||x1<y0)continue;"), Ye.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), Pe ? Ye.push("yi,xi") : Ye.push("xi,yi"), Ye.push(");if(rv!==void 0)return rv;}}}"), {
            name: qe,
            code: Ye.join("")
          }
        }(Pe, qe, ee);
        Me.push(Ye.code), te.push("return " + Ye.name + "(" + Re.join() + ");")
      }
      te.push("if(re-rs>be-bs){"), ee ? (le(!0, !1), te.push("}else{"), le(!1, !1)) : (te.push("if(fp){"), le(!0, !0), te.push("}else{"), le(!0, !1), te.push("}}else{if(fp){"), le(!1, !0), te.push("}else{"), le(!1, !1), te.push("}")), te.push("}}return " + Pe);
      var se = Me.join("") + te.join("");
      return new Function(se)()
    }
    Pe.partial = Le(!1), Pe.full = Le(!0)
  },
  45319: (ee, Pe, Ne) => {
    ee.exports = function(ee, Pe, Ne, ye, Qe, We, ke, De, Je) {
      ! function(ee, Pe) {
        var Ne = 8 * qe.log2(Pe + 1) * (ee + 1) | 0,
          ye = qe.nextPow2(Ve * Ne);
        Se.length < ye && (Me.free(Se), Se = Me.mallocInt32(ye));
        var Ye = qe.nextPow2(Fe * Ne);
        Ze.length < Ye && (Me.free(Ze), Ze = Me.mallocDouble(Ye))
      }(ee, ye + ke);
      var ve, pe = 0,
        Ae = 2 * ee;
      je(pe++, 0, 0, ye, 0, ke, Ne ? 16 : 0, -1 / 0, 1 / 0), Ne || je(pe++, 0, 0, ke, 0, ye, 1, -1 / 0, 1 / 0);
      for (; pe > 0;) {
        var ne = (pe -= 1) * Ve,
          Ue = Se[ne],
          we = Se[ne + 1],
          Ee = Se[ne + 2],
          Te = Se[ne + 3],
          oe = Se[ne + 4],
          ge = Se[ne + 5],
          Ge = pe * Fe,
          re = Ze[Ge],
          Be = Ze[Ge + 1],
          Ce = 1 & ge,
          fe = !!(16 & ge),
          Ie = Qe,
          ie = We,
          Oe = De,
          ce = Je;
        if (Ce && (Ie = De, ie = Je, Oe = Qe, ce = We), !(2 & ge && we >= (Ee = ue(ee, Ue, we, Ee, Ie, ie, Be))) && !(4 & ge && (we = He(ee, Ue, we, Ee, Ie, ie, re)) >= Ee)) {
          var ae = Ee - we,
            be = oe - Te;
          if (fe) {
            if (ee * ae * (ae + be) < Le) {
              if (void 0 !== (ve = le.scanComplete(ee, Ue, Pe, we, Ee, Ie, ie, Te, oe, Oe, ce))) return ve;
              continue
            }
          } else {
            if (ee * Math.min(ae, be) < xe) {
              if (void 0 !== (ve = Ye(ee, Ue, Pe, Ce, we, Ee, Ie, ie, Te, oe, Oe, ce))) return ve;
              continue
            }
            if (ee * ae * be < Re) {
              if (void 0 !== (ve = le.scanBipartite(ee, Ue, Pe, Ce, we, Ee, Ie, ie, Te, oe, Oe, ce))) return ve;
              continue
            }
          }
          var eP = me(ee, Ue, we, Ee, Ie, ie, re, Be);
          if (we < eP)
            if (ee * (eP - we) < xe) {
              if (void 0 !== (ve = te(ee, Ue + 1, Pe, we, eP, Ie, ie, Te, oe, Oe, ce))) return ve
            } else if (Ue === ee - 2) {
            if (void 0 !== (ve = Ce ? le.sweepBipartite(ee, Pe, Te, oe, Oe, ce, we, eP, Ie, ie) : le.sweepBipartite(ee, Pe, we, eP, Ie, ie, Te, oe, Oe, ce))) return ve
          } else je(pe++, Ue + 1, we, eP, Te, oe, Ce, -1 / 0, 1 / 0), je(pe++, Ue + 1, Te, oe, we, eP, 1 ^ Ce, -1 / 0, 1 / 0);
          if (eP < Ee) {
            var PP = se(ee, Ue, Te, oe, Oe, ce),
              NP = Oe[Ae * PP + Ue],
              MP = he(ee, Ue, PP, oe, Oe, ce, NP);
            if (MP < oe && je(pe++, Ue, eP, Ee, MP, oe, (4 | Ce) + (fe ? 16 : 0), NP, Be), Te < PP && je(pe++, Ue, eP, Ee, Te, PP, (2 | Ce) + (fe ? 16 : 0), re, NP), PP + 1 === MP) {
              if (void 0 !== (ve = fe ? ze(ee, Ue, Pe, eP, Ee, Ie, ie, PP, Oe, ce[PP]) : Ke(ee, Ue, Pe, Ce, eP, Ee, Ie, ie, PP, Oe, ce[PP]))) return ve
            } else if (PP < MP) {
              var qP;
              if (fe) {
                if (eP < (qP = Xe(ee, Ue, eP, Ee, Ie, ie, NP))) {
                  var yP = he(ee, Ue, eP, qP, Ie, ie, NP);
                  if (Ue === ee - 2) {
                    if (eP < yP && void 0 !== (ve = le.sweepComplete(ee, Pe, eP, yP, Ie, ie, PP, MP, Oe, ce))) return ve;
                    if (yP < qP && void 0 !== (ve = le.sweepBipartite(ee, Pe, yP, qP, Ie, ie, PP, MP, Oe, ce))) return ve
                  } else eP < yP && je(pe++, Ue + 1, eP, yP, PP, MP, 16, -1 / 0, 1 / 0), yP < qP && (je(pe++, Ue + 1, yP, qP, PP, MP, 0, -1 / 0, 1 / 0), je(pe++, Ue + 1, PP, MP, yP, qP, 1, -1 / 0, 1 / 0))
                }
              } else eP < (qP = Ce ? de(ee, Ue, eP, Ee, Ie, ie, NP) : Xe(ee, Ue, eP, Ee, Ie, ie, NP)) && (Ue === ee - 2 ? ve = Ce ? le.sweepBipartite(ee, Pe, PP, MP, Oe, ce, eP, qP, Ie, ie) : le.sweepBipartite(ee, Pe, eP, qP, Ie, ie, PP, MP, Oe, ce) : (je(pe++, Ue + 1, eP, qP, PP, MP, Ce, -1 / 0, 1 / 0), je(pe++, Ue + 1, PP, MP, eP, qP, 1 ^ Ce, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var Me = Ne(45291),
      qe = Ne(45295),
      ye = Ne(45323),
      Ye = ye.partial,
      te = ye.full,
      le = Ne(45310),
      se = Ne(45326),
      Qe = Ne(45328),
      xe = 128,
      Re = 1 << 22,
      Le = 1 << 22,
      me = Qe("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      he = Qe("lo===p0", ["p0"]),
      ue = Qe("lo<p0", ["p0"]),
      He = Qe("hi<=p0", ["p0"]),
      Xe = Qe("lo<=p0&&p0<=hi", ["p0"]),
      de = Qe("lo<p0&&p0<=hi", ["p0"]),
      Ve = 6,
      Fe = 2,
      Se = Me.mallocInt32(1024),
      Ze = Me.mallocDouble(1024);

    function je(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
      var se = Ve * ee;
      Se[se] = Pe, Se[se + 1] = Ne, Se[se + 2] = Me, Se[se + 3] = qe, Se[se + 4] = ye, Se[se + 5] = Ye;
      var Qe = Fe * ee;
      Ze[Qe] = te, Ze[Qe + 1] = le
    }

    function Ke(ee, Pe, Ne, Me, qe, ye, Ye, te, le, se, Qe) {
      var xe = 2 * ee,
        Re = le * xe,
        Le = se[Re + Pe];
      ee: for (var me = qe, he = qe * xe; me < ye; ++me, he += xe) {
        var ue = Ye[he + Pe],
          He = Ye[he + Pe + ee];
        if (!(Le < ue || He < Le) && (!Me || Le !== ue)) {
          for (var Xe, de = te[me], Ve = Pe + 1; Ve < ee; ++Ve) {
            ue = Ye[he + Ve], He = Ye[he + Ve + ee];
            var Fe = se[Re + Ve],
              Se = se[Re + Ve + ee];
            if (He < Fe || Se < ue) continue ee
          }
          if (void 0 !== (Xe = Me ? Ne(Qe, de) : Ne(de, Qe))) return Xe
        }
      }
    }

    function ze(ee, Pe, Ne, Me, qe, ye, Ye, te, le, se) {
      var Qe = 2 * ee,
        xe = te * Qe,
        Re = le[xe + Pe];
      ee: for (var Le = Me, me = Me * Qe; Le < qe; ++Le, me += Qe) {
        var he = Ye[Le];
        if (he !== se) {
          var ue = ye[me + Pe],
            He = ye[me + Pe + ee];
          if (!(Re < ue || He < Re)) {
            for (var Xe = Pe + 1; Xe < ee; ++Xe) {
              ue = ye[me + Xe], He = ye[me + Xe + ee];
              var de = le[xe + Xe],
                Ve = le[xe + Xe + ee];
              if (He < de || Ve < ue) continue ee
            }
            var Fe = Ne(he, se);
            if (void 0 !== Fe) return Fe
          }
        }
      }
    }
  },
  45326: (ee, Pe, Ne) => {
    ee.exports = function(ee, Pe, Ne, Ye, te, le) {
      if (Ye <= Ne + 1) return Ne;
      var se = Ne,
        Qe = Ye,
        xe = Ye + Ne >>> 1,
        Re = 2 * ee,
        Le = xe,
        me = te[Re * xe + Pe];
      for (; se < Qe;) {
        if (Qe - se < qe) {
          ye(ee, Pe, se, Qe, te, le), me = te[Re * xe + Pe];
          break
        }
        var he = Qe - se,
          ue = Math.random() * he + se | 0,
          He = te[Re * ue + Pe],
          Xe = Math.random() * he + se | 0,
          de = te[Re * Xe + Pe],
          Ve = Math.random() * he + se | 0,
          Fe = te[Re * Ve + Pe];
        He <= de ? Fe >= de ? (Le = Xe, me = de) : He >= Fe ? (Le = ue, me = He) : (Le = Ve, me = Fe) : de >= Fe ? (Le = Xe, me = de) : Fe >= He ? (Le = ue, me = He) : (Le = Ve, me = Fe);
        for (var Se = Re * (Qe - 1), Ze = Re * Le, je = 0; je < Re; ++je, ++Se, ++Ze) {
          var Ke = te[Se];
          te[Se] = te[Ze], te[Ze] = Ke
        }
        var ze = le[Qe - 1];
        le[Qe - 1] = le[Le], le[Le] = ze;
        for (Se = Re * (Qe - 1), Ze = Re * (Le = Me(ee, Pe, se, Qe - 1, te, le, me)), je = 0; je < Re; ++je, ++Se, ++Ze) {
          Ke = te[Se];
          te[Se] = te[Ze], te[Ze] = Ke
        }
        ze = le[Qe - 1];
        if (le[Qe - 1] = le[Le], le[Le] = ze, xe < Le) {
          for (Qe = Le - 1; se < Qe && te[Re * (Qe - 1) + Pe] === me;) Qe -= 1;
          Qe += 1
        } else {
          if (!(Le < xe)) break;
          for (se = Le + 1; se < Qe && te[Re * se + Pe] === me;) se += 1
        }
      }
      return Me(ee, Pe, Ne, xe, te, le, te[Re * xe + Pe])
    };
    var Me = Ne(45328)("lo<p0", ["p0"]),
      qe = 8;

    function ye(ee, Pe, Ne, Me, qe, ye) {
      for (var Ye = 2 * ee, te = Ye * (Ne + 1) + Pe, le = Ne + 1; le < Me; ++le, te += Ye)
        for (var se = qe[te], Qe = le, xe = Ye * (le - 1); Qe > Ne && qe[xe + Pe] > se; --Qe, xe -= Ye) {
          for (var Re = xe, Le = xe + Ye, me = 0; me < Ye; ++me, ++Re, ++Le) {
            var he = qe[Re];
            qe[Re] = qe[Le], qe[Le] = he
          }
          var ue = ye[Qe];
          ye[Qe] = ye[Qe - 1], ye[Qe - 1] = ue
        }
    }
  },
  45328: ee => {
    ee.exports = function(ee, Ne) {
      var Me = "abcdef".split("").concat(Ne),
        qe = [];
      ee.indexOf("lo") >= 0 && qe.push("lo=e[k+n]");
      ee.indexOf("hi") >= 0 && qe.push("hi=e[k+o]");
      return Me.push(Pe.replace("_", qe.join()).replace("$", ee)), Function.apply(void 0, Me)
    };
    var Pe = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  45317: ee => {
    ee.exports = function(ee, Me) {
      Me <= 4 * Pe ? Ne(0, Me - 1, ee) : se(0, Me - 1, ee)
    };
    var Pe = 32;

    function Ne(ee, Pe, Ne) {
      for (var Me = 2 * (ee + 1), qe = ee + 1; qe <= Pe; ++qe) {
        for (var ye = Ne[Me++], Ye = Ne[Me++], te = qe, le = Me - 2; te-- > ee;) {
          var se = Ne[le - 2],
            Qe = Ne[le - 1];
          if (se < ye) break;
          if (se === ye && Qe < Ye) break;
          Ne[le] = se, Ne[le + 1] = Qe, le -= 2
        }
        Ne[le] = ye, Ne[le + 1] = Ye
      }
    }

    function Me(ee, Pe, Ne) {
      Pe *= 2;
      var Me = Ne[ee *= 2],
        qe = Ne[ee + 1];
      Ne[ee] = Ne[Pe], Ne[ee + 1] = Ne[Pe + 1], Ne[Pe] = Me, Ne[Pe + 1] = qe
    }

    function qe(ee, Pe, Ne) {
      Pe *= 2, Ne[ee *= 2] = Ne[Pe], Ne[ee + 1] = Ne[Pe + 1]
    }

    function ye(ee, Pe, Ne, Me) {
      Pe *= 2, Ne *= 2;
      var qe = Me[ee *= 2],
        ye = Me[ee + 1];
      Me[ee] = Me[Pe], Me[ee + 1] = Me[Pe + 1], Me[Pe] = Me[Ne], Me[Pe + 1] = Me[Ne + 1], Me[Ne] = qe, Me[Ne + 1] = ye
    }

    function Ye(ee, Pe, Ne, Me, qe) {
      Pe *= 2, qe[ee *= 2] = qe[Pe], qe[Pe] = Ne, qe[ee + 1] = qe[Pe + 1], qe[Pe + 1] = Me
    }

    function te(ee, Pe, Ne) {
      Pe *= 2;
      var Me = Ne[ee *= 2],
        qe = Ne[Pe];
      return !(Me < qe) && (Me !== qe || Ne[ee + 1] > Ne[Pe + 1])
    }

    function le(ee, Pe, Ne, Me) {
      var qe = Me[ee *= 2];
      return qe < Pe || qe === Pe && Me[ee + 1] < Ne
    }

    function se(ee, Qe, xe) {
      var Re = (Qe - ee + 1) / 6 | 0,
        Le = ee + Re,
        me = Qe - Re,
        he = ee + Qe >> 1,
        ue = he - Re,
        He = he + Re,
        Xe = Le,
        de = ue,
        Ve = he,
        Fe = He,
        Se = me,
        Ze = ee + 1,
        je = Qe - 1,
        Ke = 0;
      te(Xe, de, xe) && (Ke = Xe, Xe = de, de = Ke), te(Fe, Se, xe) && (Ke = Fe, Fe = Se, Se = Ke), te(Xe, Ve, xe) && (Ke = Xe, Xe = Ve, Ve = Ke), te(de, Ve, xe) && (Ke = de, de = Ve, Ve = Ke), te(Xe, Fe, xe) && (Ke = Xe, Xe = Fe, Fe = Ke), te(Ve, Fe, xe) && (Ke = Ve, Ve = Fe, Fe = Ke), te(de, Se, xe) && (Ke = de, de = Se, Se = Ke), te(de, Ve, xe) && (Ke = de, de = Ve, Ve = Ke), te(Fe, Se, xe) && (Ke = Fe, Fe = Se, Se = Ke);
      for (var ze = xe[2 * de], We = xe[2 * de + 1], ke = xe[2 * Fe], De = xe[2 * Fe + 1], Je = 2 * Xe, ve = 2 * Ve, pe = 2 * Se, Ae = 2 * Le, ne = 2 * he, Ue = 2 * me, we = 0; we < 2; ++we) {
        var Ee = xe[Je + we],
          Te = xe[ve + we],
          oe = xe[pe + we];
        xe[Ae + we] = Ee, xe[ne + we] = Te, xe[Ue + we] = oe
      }
      qe(ue, ee, xe), qe(He, Qe, xe);
      for (var ge = Ze; ge <= je; ++ge)
        if (le(ge, ze, We, xe)) ge !== Ze && Me(ge, Ze, xe), ++Ze;
        else if (!le(ge, ke, De, xe))
        for (;;) {
          if (le(je, ke, De, xe)) {
            le(je, ze, We, xe) ? (ye(ge, Ze, je, xe), ++Ze, --je) : (Me(ge, je, xe), --je);
            break
          }
          if (--je < ge) break
        }
      Ye(ee, Ze - 1, ze, We, xe), Ye(Qe, je + 1, ke, De, xe), Ze - 2 - ee <= Pe ? Ne(ee, Ze - 2, xe) : se(ee, Ze - 2, xe), Qe - (je + 2) <= Pe ? Ne(je + 2, Qe, xe) : se(je + 2, Qe, xe), je - Ze <= Pe ? Ne(Ze, je, xe) : se(Ze, je, xe)
    }
  },
  45310: (ee, Pe, Ne) => {
    ee.exports = {
      init: function(ee) {
        var Pe = qe.nextPow2(ee);
        le.length < Pe && (Me.free(le), le = Me.mallocInt32(Pe));
        se.length < Pe && (Me.free(se), se = Me.mallocInt32(Pe));
        Qe.length < Pe && (Me.free(Qe), Qe = Me.mallocInt32(Pe));
        xe.length < Pe && (Me.free(xe), xe = Me.mallocInt32(Pe));
        Re.length < Pe && (Me.free(Re), Re = Me.mallocInt32(Pe));
        Le.length < Pe && (Me.free(Le), Le = Me.mallocInt32(Pe));
        var Ne = 8 * Pe;
        me.length < Ne && (Me.free(me), me = Me.mallocDouble(Ne))
      },
      sweepBipartite: function(ee, Pe, Ne, Me, qe, te, Re, Le, He, Xe) {
        for (var de = 0, Ve = 2 * ee, Fe = ee - 1, Se = Ve - 1, Ze = Ne; Ze < Me; ++Ze) {
          var je = te[Ze],
            Ke = Ve * Ze;
          me[de++] = qe[Ke + Fe], me[de++] = -(je + 1), me[de++] = qe[Ke + Se], me[de++] = je
        }
        for (Ze = Re; Ze < Le; ++Ze) {
          je = Xe[Ze] + Ye;
          var ze = Ve * Ze;
          me[de++] = He[ze + Fe], me[de++] = -je, me[de++] = He[ze + Se], me[de++] = je
        }
        var We = de >>> 1;
        ye(me, We);
        var ke = 0,
          De = 0;
        for (Ze = 0; Ze < We; ++Ze) {
          var Je = 0 | me[2 * Ze + 1];
          if (Je >= Ye) he(Qe, xe, De--, Je = Je - Ye | 0);
          else if (Je >= 0) he(le, se, ke--, Je);
          else if (Je <= -Ye) {
            Je = -Je - Ye | 0;
            for (var ve = 0; ve < ke; ++ve) {
              if (void 0 !== (pe = Pe(le[ve], Je))) return pe
            }
            ue(Qe, xe, De++, Je)
          } else {
            Je = -Je - 1 | 0;
            for (ve = 0; ve < De; ++ve) {
              var pe;
              if (void 0 !== (pe = Pe(Je, Qe[ve]))) return pe
            }
            ue(le, se, ke++, Je)
          }
        }
      },
      sweepComplete: function(ee, Pe, Ne, Me, qe, Ye, te, He, Xe, de) {
        for (var Ve = 0, Fe = 2 * ee, Se = ee - 1, Ze = Fe - 1, je = Ne; je < Me; ++je) {
          var Ke = Ye[je] + 1 << 1,
            ze = Fe * je;
          me[Ve++] = qe[ze + Se], me[Ve++] = -Ke, me[Ve++] = qe[ze + Ze], me[Ve++] = Ke
        }
        for (je = te; je < He; ++je) {
          Ke = de[je] + 1 << 1;
          var We = Fe * je;
          me[Ve++] = Xe[We + Se], me[Ve++] = 1 | -Ke, me[Ve++] = Xe[We + Ze], me[Ve++] = 1 | Ke
        }
        var ke = Ve >>> 1;
        ye(me, ke);
        var De = 0,
          Je = 0,
          ve = 0;
        for (je = 0; je < ke; ++je) {
          var pe = 0 | me[2 * je + 1],
            Ae = 1 & pe;
          if (je < ke - 1 && pe >> 1 === me[2 * je + 3] >> 1 && (Ae = 2, je += 1), pe < 0) {
            for (var ne = -(pe >> 1) - 1, Ue = 0; Ue < ve; ++Ue) {
              if (void 0 !== (we = Pe(Re[Ue], ne))) return we
            }
            if (0 !== Ae)
              for (Ue = 0; Ue < De; ++Ue) {
                if (void 0 !== (we = Pe(le[Ue], ne))) return we
              }
            if (1 !== Ae)
              for (Ue = 0; Ue < Je; ++Ue) {
                var we;
                if (void 0 !== (we = Pe(Qe[Ue], ne))) return we
              }
            0 === Ae ? ue(le, se, De++, ne) : 1 === Ae ? ue(Qe, xe, Je++, ne) : 2 === Ae && ue(Re, Le, ve++, ne)
          } else {
            ne = (pe >> 1) - 1;
            0 === Ae ? he(le, se, De--, ne) : 1 === Ae ? he(Qe, xe, Je--, ne) : 2 === Ae && he(Re, Le, ve--, ne)
          }
        }
      },
      scanBipartite: function(ee, Pe, Ne, Me, qe, te, Qe, xe, Re, Le, He, Xe) {
        var de = 0,
          Ve = 2 * ee,
          Fe = Pe,
          Se = Pe + ee,
          Ze = 1,
          je = 1;
        Me ? je = Ye : Ze = Ye;
        for (var Ke = qe; Ke < te; ++Ke) {
          var ze = Ke + Ze,
            We = Ve * Ke;
          me[de++] = Qe[We + Fe], me[de++] = -ze, me[de++] = Qe[We + Se], me[de++] = ze
        }
        for (Ke = Re; Ke < Le; ++Ke) {
          ze = Ke + je;
          var ke = Ve * Ke;
          me[de++] = He[ke + Fe], me[de++] = -ze
        }
        var De = de >>> 1;
        ye(me, De);
        var Je = 0;
        for (Ke = 0; Ke < De; ++Ke) {
          var ve = 0 | me[2 * Ke + 1];
          if (ve < 0) {
            var pe = !1;
            if ((ze = -ve) >= Ye ? (pe = !Me, ze -= Ye) : (pe = !!Me, ze -= 1), pe) ue(le, se, Je++, ze);
            else {
              var Ae = Xe[ze],
                ne = Ve * ze,
                Ue = He[ne + Pe + 1],
                we = He[ne + Pe + 1 + ee];
              ee: for (var Ee = 0; Ee < Je; ++Ee) {
                var Te = le[Ee],
                  oe = Ve * Te;
                if (!(we < Qe[oe + Pe + 1] || Qe[oe + Pe + 1 + ee] < Ue)) {
                  for (var ge = Pe + 2; ge < ee; ++ge)
                    if (He[ne + ge + ee] < Qe[oe + ge] || Qe[oe + ge + ee] < He[ne + ge]) continue ee;
                  var Ge, re = xe[Te];
                  if (void 0 !== (Ge = Me ? Ne(Ae, re) : Ne(re, Ae))) return Ge
                }
              }
            }
          } else he(le, se, Je--, ve - Ze)
        }
      },
      scanComplete: function(ee, Pe, Ne, Me, qe, te, se, Qe, xe, Re, Le) {
        for (var he = 0, ue = 2 * ee, He = Pe, Xe = Pe + ee, de = Me; de < qe; ++de) {
          var Ve = de + Ye,
            Fe = ue * de;
          me[he++] = te[Fe + He], me[he++] = -Ve, me[he++] = te[Fe + Xe], me[he++] = Ve
        }
        for (de = Qe; de < xe; ++de) {
          Ve = de + 1;
          var Se = ue * de;
          me[he++] = Re[Se + He], me[he++] = -Ve
        }
        var Ze = he >>> 1;
        ye(me, Ze);
        var je = 0;
        for (de = 0; de < Ze; ++de) {
          var Ke = 0 | me[2 * de + 1];
          if (Ke < 0) {
            if ((Ve = -Ke) >= Ye) le[je++] = Ve - Ye;
            else {
              var ze = Le[Ve -= 1],
                We = ue * Ve,
                ke = Re[We + Pe + 1],
                De = Re[We + Pe + 1 + ee];
              ee: for (var Je = 0; Je < je; ++Je) {
                var ve = le[Je],
                  pe = se[ve];
                if (pe === ze) break;
                var Ae = ue * ve;
                if (!(De < te[Ae + Pe + 1] || te[Ae + Pe + 1 + ee] < ke)) {
                  for (var ne = Pe + 2; ne < ee; ++ne)
                    if (Re[We + ne + ee] < te[Ae + ne] || te[Ae + ne + ee] < Re[We + ne]) continue ee;
                  var Ue = Ne(pe, ze);
                  if (void 0 !== Ue) return Ue
                }
              }
            }
          } else {
            for (Ve = Ke - Ye, Je = je - 1; Je >= 0; --Je)
              if (le[Je] === Ve) {
                for (ne = Je + 1; ne < je; ++ne) le[ne - 1] = le[ne];
                break
              }-- je
          }
        }
      }
    };
    var Me = Ne(45291),
      qe = Ne(45295),
      ye = Ne(45317),
      Ye = 1 << 28,
      te = 1024,
      le = Me.mallocInt32(te),
      se = Me.mallocInt32(te),
      Qe = Me.mallocInt32(te),
      xe = Me.mallocInt32(te),
      Re = Me.mallocInt32(te),
      Le = Me.mallocInt32(te),
      me = Me.mallocDouble(8192);

    function he(ee, Pe, Ne, Me) {
      var qe = Pe[Me],
        ye = ee[Ne - 1];
      ee[qe] = ye, Pe[ye] = qe
    }

    function ue(ee, Pe, Ne, Me) {
      ee[Ne] = Me, Pe[Me] = Ne
    }
  },
  45301: ee => {
    function Pe(ee, Ne, Me) {
      var qe = 0 | ee[Me];
      if (qe <= 0) return [];
      var ye, Ye = new Array(qe);
      if (Me === ee.length - 1)
        for (ye = 0; ye < qe; ++ye) Ye[ye] = Ne;
      else
        for (ye = 0; ye < qe; ++ye) Ye[ye] = Pe(ee, Ne, Me + 1);
      return Ye
    }
    ee.exports = function(ee, Ne) {
      switch ("undefined" === typeof Ne && (Ne = 0), typeof ee) {
        case "number":
          if (ee > 0) return function(ee, Pe) {
            var Ne, Me;
            for (Ne = new Array(ee), Me = 0; Me < ee; ++Me) Ne[Me] = Pe;
            return Ne
          }(0 | ee, Ne);
          break;
        case "object":
          if ("number" === typeof ee.length) return Pe(ee, Ne, 0)
      }
      return []
    }
  },
  45254: (ee, Pe, Ne) => {
    ee.exports = function() {
      var ee = this;
      this.components = {}, this.comps = this.components;
      var Pe = this.components,
        Ne = 1,
        qe = {},
        ye = [],
        Ye = [],
        te = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function le(ee, Ne) {
        var Me = Pe[Ne],
          ye = qe[Ne],
          Ye = ye.hash[ee];
        Ye && (ye.remove(ee), Me.RJ && (Me.multi ? (Ye.forEach((Pe => {
          Pe && Me.RJ(ee, Pe)
        })), Ye.length = 0) : Me.RJ(ee, Ye)), te.removals.push(ye), se())
      }

      function se() {
        te.timeout || (te.timeout = !0, setTimeout(Qe, 1))
      }

      function Qe() {
        te.timeout = !1, xe()
      }

      function xe() {
        te.multiComps.length && function(ee) {
          for (var Pe = 0; Pe < ee.length; Pe++) {
            var {
              entID: Ne,
              data: Me
            } = ee[Pe], qe = Me.hash[Ne];
            if (qe) {
              for (var ye = 0; ye < qe.length; ye++) qe[ye] || (qe.splice(ye, 1), ye--);
              0 === qe.length && (Me.remove(Ne), te.removals.push(Me))
            }
          }
          ee.length = 0
        }(te.multiComps), te.removals.length && function(ee) {
          for (var Pe = 0; Pe < ee.length; Pe++) {
            ee[Pe].flush()
          }
          ee.length = 0
        }(te.removals)
      }
      this.Kqe = qe, this._systems = ye, this._renderSystems = Ye, this.Wqe = function(Pe) {
        var Me = Ne++;
        return Array.isArray(Pe) && Pe.forEach((Pe => ee.J3(Me, Pe))), Me
      }, this.deleteEntity = function(Pe) {
        return Object.keys(qe).forEach((ee => {
          qe[ee].hash[Pe] && le(Pe, ee)
        })), ee
      }, this.zqe = function(ee) {
        if (!ee) throw new Error("Missing component definition");
        var Ne = ee.name;
        if (!Ne) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof Ne) throw new Error("Component name must be a string.");
        if ("" === Ne) throw new Error("Component name must be a non-empty string.");
        if (qe[Ne]) throw new Error(`Component ${Ne} already exists.`);
        var te = {};
        return te.name = Ne, te.multi = !!ee.multi, te.order = isNaN(ee.order) ? 99 : ee.order, te.stateConstructor = ee.stateConstructor || null, te.state = ee.state || {}, te.dW = ee.dW || null, te.RJ = ee.RJ || null, te.system = ee.system || null, te.UW = ee.UW || null, Pe[Ne] = te, qe[Ne] = new Me, qe[Ne]._pendingMultiCleanup = !1, qe[Ne]._multiCleanupIDs = te.multi ? [] : null, te.system && (ye.push(Ne), ye.sort(((ee, Ne) => Pe[ee].order - Pe[Ne].order))), te.UW && (Ye.push(Ne), Ye.sort(((ee, Ne) => Pe[ee].order - Pe[Ne].order))), Ne
      }, this.overwriteComponent = function(ee, Ne) {
        var Me = Pe[ee];
        if (!Me) throw new Error(`Unknown component: ${ee}`);
        if (!Ne) throw new Error("Missing component definition");
        if (Me.name !== Ne.name) throw new Error("Overwriting component must use the same name property.");
        var te = {};
        te.name = ee, te.multi = !!Ne.multi, te.order = isNaN(Ne.order) ? 99 : Ne.order, te.state = Ne.state || {}, te.dW = Ne.dW || null, te.RJ = Ne.RJ || null, te.system = Ne.system || null, te.UW = Ne.UW || null, Pe[ee] = te, qe[ee]._pendingMultiCleanup = !1, qe[ee]._multiCleanupIDs = te.multi ? [] : null;
        var le = ye.indexOf(ee);
        te.system && le < 0 && ye.push(ee), !te.system && le >= 0 && ye.splice(le, 1), ye.sort(((ee, Ne) => Pe[ee].order - Pe[Ne].order));
        var se = Ye.indexOf(ee);
        te.UW && se < 0 && Ye.push(ee), !te.UW && se >= 0 && Ye.splice(se, 1), Ye.sort(((ee, Ne) => Pe[ee].order - Pe[Ne].order));
        var Qe = te.state;
        return this.Jqe(ee).forEach((ee => {
          for (var Pe in Qe) Pe in ee || (ee[Pe] = Qe[Pe]);
          te.dW && te.dW(ee.vqe, ee)
        })), ee
      }, this.deleteComponent = function(Ne) {
        var Me = qe[Ne];
        if (!Me) throw new Error(`Unknown component: ${Ne}`);
        Me.flush(), Me.list.forEach((ee => {
          ee && le(ee.vqe || ee[0].vqe, Ne)
        }));
        var te = ye.indexOf(Ne),
          se = Ye.indexOf(Ne);
        return te > -1 && ye.splice(te, 1), se > -1 && Ye.splice(se, 1), qe[Ne].dispose(), delete qe[Ne], delete Pe[Ne], ee
      }, this.J3 = function(ee, Ne, Me) {
        var ye, Ye = Pe[Ne],
          te = qe[Ne];
        if (!te) throw new Error(`Unknown component: ${Ne}.`);
        if (te.hash[ee] && !Ye.multi) throw new Error(`Entity ${ee} already has component: ${Ne}.`);
        if (Ye.stateConstructor) {
          if (!(ye = new Ye.stateConstructor).hasOwnProperty("vqe")) throw new Error(`Component ${Ye.name} stateConstructor type does not have property __id`);
          Object.assign(ye, Ye.state, Me)
        } else ye = {
          vqe: ee,
          ...Ye.state,
          ...Me
        };
        if (ye.vqe = ee, Ye.multi) {
          var le = te.hash[ee];
          le || (le = [], te.add(ee, le)), le.push(ye)
        } else te.add(ee, ye);
        return Ye.dW && Ye.dW(ee, ye), this
      }, this.pqe = function(ee, Pe) {
        var Ne = qe[Pe];
        if (!Ne) throw new Error(`Unknown component: ${Pe}.`);
        return !!Ne.hash[ee]
      }, this.kqe = function(Pe, Ne) {
        if (!qe[Ne]) throw new Error(`Unknown component: ${Ne}.`);
        return le(Pe, Ne), ee
      }, this.getState = function(ee, Pe) {
        var Ne = qe[Pe];
        if (!Ne) throw new Error(`Unknown component: ${Pe}.`);
        return Ne.hash[ee]
      }, this.Jqe = function(ee) {
        var Pe = qe[ee];
        if (!Pe) throw new Error(`Unknown component: ${ee}.`);
        return xe(), Pe.list
      }, this.Aqe = function(ee) {
        if (!qe[ee]) throw new Error(`Unknown component: ${ee}.`);
        var Pe = qe[ee].hash;
        return ee => Pe[ee]
      }, this.nqe = function(ee) {
        if (!qe[ee]) throw new Error(`Unknown component: ${ee}.`);
        var Pe = qe[ee].hash;
        return ee => !!Pe[ee]
      }, this.tR = function(Ne) {
        xe();
        for (var Me = 0; Me < ye.length; Me++) {
          var Ye = ye[Me],
            te = Pe[Ye],
            le = qe[Ye];
          te.system(Ne, le.list), xe()
        }
        return ee
      }, this.render = function(Ne) {
        xe();
        for (var Me = 0; Me < Ye.length; Me++) {
          var ye = Ye[Me],
            te = Pe[ye],
            le = qe[ye];
          te.UW(Ne, le.list), xe()
        }
        return ee
      }, this.removeMultiComponent = function(Ne, Me, ye) {
        var Ye = Pe[Me],
          le = qe[Me];
        if (!le) throw new Error(`Unknown component: ${Me}.`);
        if (!Ye.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(ee, Pe, Ne, Me) {
          var qe = Ne.hash[ee];
          if (qe) {
            var ye = qe[Me];
            ye && (qe[Me] = null, Pe.RJ && Pe.RJ(ee, ye), te.multiComps.push({
              entID: ee,
              data: Ne
            }), se())
          }
        }(Ne, Ye, le, ye), ee
      }
    };
    var Me = Ne(45258)
  },
  45258: ee => {
    function Pe(ee, Pe) {
      var Ne = ee._map[Pe];
      if (delete ee.hash[Pe], delete ee._map[Pe], Ne === ee.list.length - 1) ee.list.pop(), ee._idList.pop();
      else {
        var Me = ee.list.pop();
        ee.list[Ne] = Me;
        var qe = ee._idList.pop();
        ee._idList[Ne] = qe, ee._map[qe] = Ne
      }
    }
    ee.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(ee, Pe) {
        if ("number" === typeof this._map[ee]) {
          var Ne = this._map[ee];
          this.hash[ee] = Pe, this.list[Ne] = Pe, this._idList[Ne] = ee
        } else this._map[ee] = this.list.length, this.hash[ee] = Pe, this.list.push(Pe), this._idList.push(ee)
      }
      remove(ee) {
        var Pe = this._map[ee];
        this.hash[ee] = null, this.list[Pe] = null, this._pendingRemovals.push(ee)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var ee = 0; ee < this._pendingRemovals.length; ee++) {
          var Ne = this._pendingRemovals[ee];
          null === this.hash[Ne] && Pe(this, Ne)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  45201: ee => {
    ee.exports = function(ee) {
      for (var Pe = new Array(ee), Ne = 0; Ne < ee; ++Ne) Pe[Ne] = Ne;
      return Pe
    }
  },
  45205: ee => {
    function Pe(ee) {
      return !!ee.constructor && "function" === typeof ee.constructor.isBuffer && ee.constructor.isBuffer(ee)
    }
    ee.exports = function(ee) {
      return null != ee && (Pe(ee) || function(ee) {
        return "function" === typeof ee.readFloatLE && "function" === typeof ee.slice && Pe(ee.slice(0, 0))
      }(ee) || !!ee._isBuffer)
    }
  },
  45366: (ee, Pe, Ne) => {
    ee = Ne.nmd(ee);
    var Me = "__lodash_hash_undefined__",
      qe = 9007199254740991,
      ye = "[object Arguments]",
      Ye = "[object Boolean]",
      te = "[object Date]",
      le = "[object Function]",
      se = "[object GeneratorFunction]",
      Qe = "[object Map]",
      xe = "[object Number]",
      Re = "[object Object]",
      Le = "[object Promise]",
      me = "[object RegExp]",
      he = "[object Set]",
      ue = "[object String]",
      He = "[object Symbol]",
      Xe = "[object WeakMap]",
      de = "[object ArrayBuffer]",
      Ve = "[object DataView]",
      Fe = "[object Float32Array]",
      Se = "[object Float64Array]",
      Ze = "[object Int8Array]",
      je = "[object Int16Array]",
      Ke = "[object Int32Array]",
      ze = "[object Uint8Array]",
      We = "[object Uint8ClampedArray]",
      ke = "[object Uint16Array]",
      De = "[object Uint32Array]",
      Je = /\w*$/,
      ve = /^\[object .+?Constructor\]$/,
      pe = /^(?:0|[1-9]\d*)$/,
      Ae = {};
    Ae[ye] = Ae["[object Array]"] = Ae[de] = Ae[Ve] = Ae[Ye] = Ae[te] = Ae[Fe] = Ae[Se] = Ae[Ze] = Ae[je] = Ae[Ke] = Ae[Qe] = Ae[xe] = Ae[Re] = Ae[me] = Ae[he] = Ae[ue] = Ae[He] = Ae[ze] = Ae[We] = Ae[ke] = Ae[De] = !0, Ae["[object Error]"] = Ae[le] = Ae[Xe] = !1;
    var ne = "object" == typeof Ne.g && Ne.g && Ne.g.Object === Object && Ne.g,
      Ue = "object" == typeof self && self && self.Object === Object && self,
      we = ne || Ue || Function("return this")(),
      Ee = Pe && !Pe.nodeType && Pe,
      Te = Ee && ee && !ee.nodeType && ee,
      oe = Te && Te.exports === Ee;

    function ge(ee, Pe) {
      return ee.set(Pe[0], Pe[1]), ee
    }

    function Ge(ee, Pe) {
      return ee.add(Pe), ee
    }

    function re(ee, Pe, Ne, Me) {
      var qe = -1,
        ye = ee ? ee.length : 0;
      for (Me && ye && (Ne = ee[++qe]); ++qe < ye;) Ne = Pe(Ne, ee[qe], qe, ee);
      return Ne
    }

    function Be(ee) {
      var Pe = !1;
      if (null != ee && "function" != typeof ee.toString) try {
        Pe = !!(ee + "")
      } catch (Ne) {}
      return Pe
    }

    function Ce(ee) {
      var Pe = -1,
        Ne = Array(ee.size);
      return ee.forEach((function(ee, Me) {
        Ne[++Pe] = [Me, ee]
      })), Ne
    }

    function fe(ee, Pe) {
      return function(Ne) {
        return ee(Pe(Ne))
      }
    }

    function Ie(ee) {
      var Pe = -1,
        Ne = Array(ee.size);
      return ee.forEach((function(ee) {
        Ne[++Pe] = ee
      })), Ne
    }
    var ie = Array.prototype,
      Oe = Function.prototype,
      ce = Object.prototype,
      ae = we["__core-js_shared__"],
      be = function() {
        var ee = /[^.]+$/.exec(ae && ae.keys && ae.keys.IE_PROTO || "");
        return ee ? "Symbol(src)_1." + ee : ""
      }(),
      eP = Oe.toString,
      PP = ce.hasOwnProperty,
      NP = ce.toString,
      MP = RegExp("^" + eP.call(PP).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      qP = oe ? we.Jx : void 0,
      yP = we.Symbol,
      YP = we.Uint8Array,
      tP = fe(Object.getPrototypeOf, Object),
      lP = Object.create,
      sP = ce.propertyIsEnumerable,
      QP = ie.splice,
      xP = Object.getOwnPropertySymbols,
      RP = qP ? qP.isBuffer : void 0,
      LP = fe(Object.keys, Object),
      mP = oP(we, "DataView"),
      hP = oP(we, "Map"),
      uP = oP(we, "Promise"),
      HP = oP(we, "Set"),
      XP = oP(we, "WeakMap"),
      dP = oP(Object, "create"),
      VP = CP(mP),
      FP = CP(hP),
      SP = CP(uP),
      ZP = CP(HP),
      jP = CP(XP),
      KP = yP ? yP.prototype : void 0,
      zP = KP ? KP.valueOf : void 0;

    function WP(ee) {
      var Pe = -1,
        Ne = ee ? ee.length : 0;
      for (this.clear(); ++Pe < Ne;) {
        var Me = ee[Pe];
        this.set(Me[0], Me[1])
      }
    }

    function kP(ee) {
      var Pe = -1,
        Ne = ee ? ee.length : 0;
      for (this.clear(); ++Pe < Ne;) {
        var Me = ee[Pe];
        this.set(Me[0], Me[1])
      }
    }

    function DP(ee) {
      var Pe = -1,
        Ne = ee ? ee.length : 0;
      for (this.clear(); ++Pe < Ne;) {
        var Me = ee[Pe];
        this.set(Me[0], Me[1])
      }
    }

    function JP(ee) {
      this.__data__ = new kP(ee)
    }

    function vP(ee, Pe) {
      var Ne = IP(ee) || function(ee) {
          return function(ee) {
            return function(ee) {
              return !!ee && "object" == typeof ee
            }(ee) && iP(ee)
          }(ee) && PP.call(ee, "callee") && (!sP.call(ee, "callee") || NP.call(ee) == ye)
        }(ee) ? function(ee, Pe) {
          for (var Ne = -1, Me = Array(ee); ++Ne < ee;) Me[Ne] = Pe(Ne);
          return Me
        }(ee.length, String) : [],
        Me = Ne.length,
        qe = !!Me;
      for (var Ye in ee) !Pe && !PP.call(ee, Ye) || qe && ("length" == Ye || rP(Ye, Me)) || Ne.push(Ye);
      return Ne
    }

    function pP(ee, Pe, Ne) {
      var Me = ee[Pe];
      PP.call(ee, Pe) && fP(Me, Ne) && (void 0 !== Ne || Pe in ee) || (ee[Pe] = Ne)
    }

    function AP(ee, Pe) {
      for (var Ne = ee.length; Ne--;)
        if (fP(ee[Ne][0], Pe)) return Ne;
      return -1
    }

    function nP(ee, Pe, Ne, Me, qe, Le, Xe) {
      var ve;
      if (Me && (ve = Le ? Me(ee, qe, Le, Xe) : Me(ee)), void 0 !== ve) return ve;
      if (!aP(ee)) return ee;
      var pe = IP(ee);
      if (pe) {
        if (ve = function(ee) {
            var Pe = ee.length,
              Ne = ee.constructor(Pe);
            Pe && "string" == typeof ee[0] && PP.call(ee, "index") && (Ne.index = ee.index, Ne.input = ee.input);
            return Ne
          }(ee), !Pe) return function(ee, Pe) {
          var Ne = -1,
            Me = ee.length;
          Pe || (Pe = Array(Me));
          for (; ++Ne < Me;) Pe[Ne] = ee[Ne];
          return Pe
        }(ee, ve)
      } else {
        var ne = GP(ee),
          Ue = ne == le || ne == se;
        if (OP(ee)) return function(ee, Pe) {
          if (Pe) return ee.slice();
          var Ne = new ee.constructor(ee.length);
          return ee.copy(Ne), Ne
        }(ee, Pe);
        if (ne == Re || ne == ye || Ue && !Le) {
          if (Be(ee)) return Le ? ee : {};
          if (ve = function(ee) {
              return "function" != typeof ee.constructor || BP(ee) ? {} : (Pe = tP(ee), aP(Pe) ? lP(Pe) : {});
              var Pe
            }(Ue ? {} : ee), !Pe) return function(ee, Pe) {
            return EP(ee, gP(ee), Pe)
          }(ee, function(ee, Pe) {
            return ee && EP(Pe, bP(Pe), ee)
          }(ve, ee))
        } else {
          if (!Ae[ne]) return Le ? ee : {};
          ve = function(ee, Pe, Ne, Me) {
            var qe = ee.constructor;
            switch (Pe) {
              case de:
                return wP(ee);
              case Ye:
              case te:
                return new qe(+ee);
              case Ve:
                return function(ee, Pe) {
                  var Ne = Pe ? wP(ee.buffer) : ee.buffer;
                  return new ee.constructor(Ne, ee.byteOffset, ee.byteLength)
                }(ee, Me);
              case Fe:
              case Se:
              case Ze:
              case je:
              case Ke:
              case ze:
              case We:
              case ke:
              case De:
                return function(ee, Pe) {
                  var Ne = Pe ? wP(ee.buffer) : ee.buffer;
                  return new ee.constructor(Ne, ee.byteOffset, ee.length)
                }(ee, Me);
              case Qe:
                return function(ee, Pe, Ne) {
                  var Me = Pe ? Ne(Ce(ee), !0) : Ce(ee);
                  return re(Me, ge, new ee.constructor)
                }(ee, Me, Ne);
              case xe:
              case ue:
                return new qe(ee);
              case me:
                return function(ee) {
                  var Pe = new ee.constructor(ee.source, Je.exec(ee));
                  return Pe.lastIndex = ee.lastIndex, Pe
                }(ee);
              case he:
                return function(ee, Pe, Ne) {
                  var Me = Pe ? Ne(Ie(ee), !0) : Ie(ee);
                  return re(Me, Ge, new ee.constructor)
                }(ee, Me, Ne);
              case He:
                return ye = ee, zP ? Object(zP.call(ye)) : {}
            }
            var ye
          }(ee, ne, nP, Pe)
        }
      }
      Xe || (Xe = new JP);
      var we = Xe.get(ee);
      if (we) return we;
      if (Xe.set(ee, ve), !pe) var Ee = Ne ? function(ee) {
        return function(ee, Pe, Ne) {
          var Me = Pe(ee);
          return IP(ee) ? Me : function(ee, Pe) {
            for (var Ne = -1, Me = Pe.length, qe = ee.length; ++Ne < Me;) ee[qe + Ne] = Pe[Ne];
            return ee
          }(Me, Ne(ee))
        }(ee, bP, gP)
      }(ee) : bP(ee);
      return function(ee, Pe) {
        for (var Ne = -1, Me = ee ? ee.length : 0; ++Ne < Me && !1 !== Pe(ee[Ne], Ne, ee););
      }(Ee || ee, (function(qe, ye) {
        Ee && (qe = ee[ye = qe]), pP(ve, ye, nP(qe, Pe, Ne, Me, ye, ee, Xe))
      })), ve
    }

    function UP(ee) {
      return !(!aP(ee) || (Pe = ee, be && be in Pe)) && (cP(ee) || Be(ee) ? MP : ve).test(CP(ee));
      var Pe
    }

    function wP(ee) {
      var Pe = new ee.constructor(ee.byteLength);
      return new YP(Pe).set(new YP(ee)), Pe
    }

    function EP(ee, Pe, Ne, Me) {
      Ne || (Ne = {});
      for (var qe = -1, ye = Pe.length; ++qe < ye;) {
        var Ye = Pe[qe],
          te = Me ? Me(Ne[Ye], ee[Ye], Ye, Ne, ee) : void 0;
        pP(Ne, Ye, void 0 === te ? ee[Ye] : te)
      }
      return Ne
    }

    function TP(ee, Pe) {
      var Ne = ee.__data__;
      return function(ee) {
        var Pe = typeof ee;
        return "string" == Pe || "number" == Pe || "symbol" == Pe || "boolean" == Pe ? "__proto__" !== ee : null === ee
      }(Pe) ? Ne["string" == typeof Pe ? "string" : "hash"] : Ne.map
    }

    function oP(ee, Pe) {
      var Ne = function(ee, Pe) {
        return null == ee ? void 0 : ee[Pe]
      }(ee, Pe);
      return UP(Ne) ? Ne : void 0
    }
    WP.prototype.clear = function() {
      this.__data__ = dP ? dP(null) : {}
    }, WP.prototype.delete = function(ee) {
      return this.has(ee) && delete this.__data__[ee]
    }, WP.prototype.get = function(ee) {
      var Pe = this.__data__;
      if (dP) {
        var Ne = Pe[ee];
        return Ne === Me ? void 0 : Ne
      }
      return PP.call(Pe, ee) ? Pe[ee] : void 0
    }, WP.prototype.has = function(ee) {
      var Pe = this.__data__;
      return dP ? void 0 !== Pe[ee] : PP.call(Pe, ee)
    }, WP.prototype.set = function(ee, Pe) {
      return this.__data__[ee] = dP && void 0 === Pe ? Me : Pe, this
    }, kP.prototype.clear = function() {
      this.__data__ = []
    }, kP.prototype.delete = function(ee) {
      var Pe = this.__data__,
        Ne = AP(Pe, ee);
      return !(Ne < 0) && (Ne == Pe.length - 1 ? Pe.pop() : QP.call(Pe, Ne, 1), !0)
    }, kP.prototype.get = function(ee) {
      var Pe = this.__data__,
        Ne = AP(Pe, ee);
      return Ne < 0 ? void 0 : Pe[Ne][1]
    }, kP.prototype.has = function(ee) {
      return AP(this.__data__, ee) > -1
    }, kP.prototype.set = function(ee, Pe) {
      var Ne = this.__data__,
        Me = AP(Ne, ee);
      return Me < 0 ? Ne.push([ee, Pe]) : Ne[Me][1] = Pe, this
    }, DP.prototype.clear = function() {
      this.__data__ = {
        hash: new WP,
        map: new(hP || kP),
        string: new WP
      }
    }, DP.prototype.delete = function(ee) {
      return TP(this, ee).delete(ee)
    }, DP.prototype.get = function(ee) {
      return TP(this, ee).get(ee)
    }, DP.prototype.has = function(ee) {
      return TP(this, ee).has(ee)
    }, DP.prototype.set = function(ee, Pe) {
      return TP(this, ee).set(ee, Pe), this
    }, JP.prototype.clear = function() {
      this.__data__ = new kP
    }, JP.prototype.delete = function(ee) {
      return this.__data__.delete(ee)
    }, JP.prototype.get = function(ee) {
      return this.__data__.get(ee)
    }, JP.prototype.has = function(ee) {
      return this.__data__.has(ee)
    }, JP.prototype.set = function(ee, Pe) {
      var Ne = this.__data__;
      if (Ne instanceof kP) {
        var Me = Ne.__data__;
        if (!hP || Me.length < 199) return Me.push([ee, Pe]), this;
        Ne = this.__data__ = new DP(Me)
      }
      return Ne.set(ee, Pe), this
    };
    var gP = xP ? fe(xP, Object) : function() {
        return []
      },
      GP = function(ee) {
        return NP.call(ee)
      };

    function rP(ee, Pe) {
      return !!(Pe = null == Pe ? qe : Pe) && ("number" == typeof ee || pe.test(ee)) && ee > -1 && ee % 1 == 0 && ee < Pe
    }

    function BP(ee) {
      var Pe = ee && ee.constructor;
      return ee === ("function" == typeof Pe && Pe.prototype || ce)
    }

    function CP(ee) {
      if (null != ee) {
        try {
          return eP.call(ee)
        } catch (Pe) {}
        try {
          return ee + ""
        } catch (Pe) {}
      }
      return ""
    }

    function fP(ee, Pe) {
      return ee === Pe || ee !== ee && Pe !== Pe
    }(mP && GP(new mP(new ArrayBuffer(1))) != Ve || hP && GP(new hP) != Qe || uP && GP(uP.resolve()) != Le || HP && GP(new HP) != he || XP && GP(new XP) != Xe) && (GP = function(ee) {
      var Pe = NP.call(ee),
        Ne = Pe == Re ? ee.constructor : void 0,
        Me = Ne ? CP(Ne) : void 0;
      if (Me) switch (Me) {
        case VP:
          return Ve;
        case FP:
          return Qe;
        case SP:
          return Le;
        case ZP:
          return he;
        case jP:
          return Xe
      }
      return Pe
    });
    var IP = Array.isArray;

    function iP(ee) {
      return null != ee && function(ee) {
        return "number" == typeof ee && ee > -1 && ee % 1 == 0 && ee <= qe
      }(ee.length) && !cP(ee)
    }
    var OP = RP || function() {
      return !1
    };

    function cP(ee) {
      var Pe = aP(ee) ? NP.call(ee) : "";
      return Pe == le || Pe == se
    }

    function aP(ee) {
      var Pe = typeof ee;
      return !!ee && ("object" == Pe || "function" == Pe)
    }

    function bP(ee) {
      return iP(ee) ? vP(ee) : function(ee) {
        if (!BP(ee)) return LP(ee);
        var Pe = [];
        for (var Ne in Object(ee)) PP.call(ee, Ne) && "constructor" != Ne && Pe.push(Ne);
        return Pe
      }(ee)
    }
    ee.exports = function(ee) {
      return nP(ee, !0, !0)
    }
  },
  45193: (ee, Pe, Ne) => {
    var Me = Ne(45201),
      qe = Ne(45205),
      ye = "undefined" !== typeof Float64Array;

    function Ye(ee, Pe) {
      return ee[0] - Pe[0]
    }

    function te() {
      var ee, Pe = this.stride,
        Ne = new Array(Pe.length);
      for (ee = 0; ee < Ne.length; ++ee) Ne[ee] = [Math.abs(Pe[ee]), ee];
      Ne.sort(Ye);
      var Me = new Array(Ne.length);
      for (ee = 0; ee < Me.length; ++ee) Me[ee] = Ne[ee][1];
      return Me
    }

    function le(ee, Pe) {
      var Ne = ["View", Pe, "d", ee].join("");
      Pe < 0 && (Ne = "View_Nil" + ee);
      var qe = "generic" === ee;
      if (-1 === Pe) {
        var ye = "function " + Ne + "(a){this.data=a;};var proto=" + Ne + ".prototype;proto.dtype='" + ee + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + Ne + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + Ne + "(a){return new " + Ne + "(a);}";
        return new Function(ye)()
      }
      if (0 === Pe) {
        ye = "function " + Ne + "(a,d) {this.data = a;this.offset = d};var proto=" + Ne + ".prototype;proto.dtype='" + ee + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + Ne + "_copy() {return new " + Ne + "(this.data,this.offset)};proto.pick=function " + Ne + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + Ne + "_get(){return " + (qe ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + Ne + "_set(v){return " + (qe ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + Ne + "(a,b,c,d){return new " + Ne + "(a,d)}";
        return new Function("TrivialArray", ye)(se[ee][0])
      }
      ye = ["'use strict'"];
      var Ye = Me(Pe),
        le = Ye.map((function(ee) {
          return "i" + ee
        })),
        Qe = "this.offset+" + Ye.map((function(ee) {
          return "this.stride[" + ee + "]*i" + ee
        })).join("+"),
        xe = Ye.map((function(ee) {
          return "b" + ee
        })).join(","),
        Re = Ye.map((function(ee) {
          return "c" + ee
        })).join(",");
      ye.push("function " + Ne + "(a," + xe + "," + Re + ",d){this.data=a", "this.shape=[" + xe + "]", "this.stride=[" + Re + "]", "this.offset=d|0}", "var proto=" + Ne + ".prototype", "proto.dtype='" + ee + "'", "proto.dimension=" + Pe), ye.push("Object.defineProperty(proto,'size',{get:function " + Ne + "_size(){return " + Ye.map((function(ee) {
        return "this.shape[" + ee + "]"
      })).join("*"), "}})"), 1 === Pe ? ye.push("proto.order=[0]") : (ye.push("Object.defineProperty(proto,'order',{get:"), Pe < 4 ? (ye.push("function " + Ne + "_order(){"), 2 === Pe ? ye.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === Pe && ye.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : ye.push("ORDER})")), ye.push("proto.set=function " + Ne + "_set(" + le.join(",") + ",v){"), qe ? ye.push("return this.data.set(" + Qe + ",v)}") : ye.push("return this.data[" + Qe + "]=v}"), ye.push("proto.get=function " + Ne + "_get(" + le.join(",") + "){"), qe ? ye.push("return this.data.get(" + Qe + ")}") : ye.push("return this.data[" + Qe + "]}"), ye.push("proto.index=function " + Ne + "_index(", le.join(), "){return " + Qe + "}"), ye.push("proto.hi=function " + Ne + "_hi(" + le.join(",") + "){return new " + Ne + "(this.data," + Ye.map((function(ee) {
        return ["(typeof i", ee, "!=='number'||i", ee, "<0)?this.shape[", ee, "]:i", ee, "|0"].join("")
      })).join(",") + "," + Ye.map((function(ee) {
        return "this.stride[" + ee + "]"
      })).join(",") + ",this.offset)}");
      var Le = Ye.map((function(ee) {
          return "a" + ee + "=this.shape[" + ee + "]"
        })),
        me = Ye.map((function(ee) {
          return "c" + ee + "=this.stride[" + ee + "]"
        }));
      ye.push("proto.lo=function " + Ne + "_lo(" + le.join(",") + "){var b=this.offset,d=0," + Le.join(",") + "," + me.join(","));
      for (var he = 0; he < Pe; ++he) ye.push("if(typeof i" + he + "==='number'&&i" + he + ">=0){d=i" + he + "|0;b+=c" + he + "*d;a" + he + "-=d}");
      ye.push("return new " + Ne + "(this.data," + Ye.map((function(ee) {
        return "a" + ee
      })).join(",") + "," + Ye.map((function(ee) {
        return "c" + ee
      })).join(",") + ",b)}"), ye.push("proto.step=function " + Ne + "_step(" + le.join(",") + "){var " + Ye.map((function(ee) {
        return "a" + ee + "=this.shape[" + ee + "]"
      })).join(",") + "," + Ye.map((function(ee) {
        return "b" + ee + "=this.stride[" + ee + "]"
      })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
      for (he = 0; he < Pe; ++he) ye.push("if(typeof i" + he + "==='number'){d=i" + he + "|0;if(d<0){c+=b" + he + "*(a" + he + "-1);a" + he + "=ceil(-a" + he + "/d)}else{a" + he + "=ceil(a" + he + "/d)}b" + he + "*=d}");
      ye.push("return new " + Ne + "(this.data," + Ye.map((function(ee) {
        return "a" + ee
      })).join(",") + "," + Ye.map((function(ee) {
        return "b" + ee
      })).join(",") + ",c)}");
      var ue = new Array(Pe),
        He = new Array(Pe);
      for (he = 0; he < Pe; ++he) ue[he] = "a[i" + he + "]", He[he] = "b[i" + he + "]";
      ye.push("proto.transpose=function " + Ne + "_transpose(" + le + "){" + le.map((function(ee, Pe) {
        return ee + "=(" + ee + "===undefined?" + Pe + ":" + ee + "|0)"
      })).join(";"), "var a=this.shape,b=this.stride;return new " + Ne + "(this.data," + ue.join(",") + "," + He.join(",") + ",this.offset)}"), ye.push("proto.pick=function " + Ne + "_pick(" + le + "){var a=[],b=[],c=this.offset");
      for (he = 0; he < Pe; ++he) ye.push("if(typeof i" + he + "==='number'&&i" + he + ">=0){c=(c+this.stride[" + he + "]*i" + he + ")|0}else{a.push(this.shape[" + he + "]);b.push(this.stride[" + he + "])}");
      return ye.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), ye.push("return function construct_" + Ne + "(data,shape,stride,offset){return new " + Ne + "(data," + Ye.map((function(ee) {
        return "shape[" + ee + "]"
      })).join(",") + "," + Ye.map((function(ee) {
        return "stride[" + ee + "]"
      })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", ye.join("\n"))(se[ee], te)
    }
    var se = {
      float32: [],
      float64: [],
      int8: [],
      int16: [],
      int32: [],
      uint8: [],
      uint16: [],
      uint32: [],
      array: [],
      uint8_clamped: [],
      bigint64: [],
      biguint64: [],
      buffer: [],
      generic: []
    };
    ee.exports = function(ee, Pe, Ne, Me) {
      if (void 0 === ee) return (0, se.array[0])([]);
      "number" === typeof ee && (ee = [ee]), void 0 === Pe && (Pe = [ee.length]);
      var Ye = Pe.length;
      if (void 0 === Ne) {
        Ne = new Array(Ye);
        for (var te = Ye - 1, Qe = 1; te >= 0; --te) Ne[te] = Qe, Qe *= Pe[te]
      }
      if (void 0 === Me) {
        Me = 0;
        for (te = 0; te < Ye; ++te) Ne[te] < 0 && (Me -= (Pe[te] - 1) * Ne[te])
      }
      for (var xe = function(ee) {
          if (qe(ee)) return "buffer";
          if (ye) switch (Object.prototype.toString.call(ee)) {
            case "[object Float64Array]":
              return "float64";
            case "[object Float32Array]":
              return "float32";
            case "[object Int8Array]":
              return "int8";
            case "[object Int16Array]":
              return "int16";
            case "[object Int32Array]":
              return "int32";
            case "[object Uint8Array]":
              return "uint8";
            case "[object Uint16Array]":
              return "uint16";
            case "[object Uint32Array]":
              return "uint32";
            case "[object Uint8ClampedArray]":
              return "uint8_clamped";
            case "[object BigInt64Array]":
              return "bigint64";
            case "[object BigUint64Array]":
              return "biguint64"
          }
          return Array.isArray(ee) ? "array" : "generic"
        }(ee), Re = se[xe]; Re.length <= Ye + 1;) Re.push(le(xe, Re.length - 1));
      return (0, Re[Ye + 1])(ee, Pe, Ne, Me)
    }
  },
  45407: ee => {
    function Pe(ee, Pe, Ne) {
      for (var Me = ee.length, qe = -1 / 0, ye = 1 / 0, Ye = 0; Ye < Me; Ye++) {
        var te = (Ne[0][Ye] - ee[Ye]) / Pe[Ye],
          le = (Ne[1][Ye] - ee[Ye]) / Pe[Ye];
        if (te > le) {
          var se = te;
          te = le, le = se
        }
        if (le < qe || te > ye) return 1 / 0;
        te > qe && (qe = te), le < ye && (ye = le)
      }
      return qe > ye ? 1 / 0 : qe
    }
    ee.exports = function(ee, Ne, Me, qe) {
      var ye = Pe(Ne, Me, qe);
      if (ye === 1 / 0) ee = null;
      else {
        ee = ee || [];
        for (var Ye = 0; Ye < Ne.length; Ye++) ee[Ye] = Ne[Ye] + Me[Ye] * ye
      }
      return ee
    }, ee.exports.distance = Pe
  },
  42898: (ee, Pe, Ne) => {
    var Me = Ne(42906);

    function qe(ee) {
      for (var Pe, Ne, qe = 0, ye = ee.length, Ye = 0; Ye < ee.length;) {
        for (Pe = ee[Ye], Ne = 0; Ye < ye && ee[Ye] === Pe;) ++Ye, ++Ne;
        qe += Me.log2(Ne) / 7 | 0, qe += Me.log2(Pe >>> 0) / 7 | 0, qe += 2
      }
      return qe
    }
    Pe.size = qe, Pe.encode = function(ee, Pe) {
      Pe || (Pe = new Uint8Array(qe(ee)));
      for (var Ne, Me, ye = 0, Ye = Pe.length, te = 0; te < ee.length;) {
        for (Ne = ee[te], Me = 0; te < ee.length && ee[te] === Ne;) ++te, ++Me;
        for (; ye < Ye && Me >= 128;) Pe[ye++] = 128 + (127 & Me), Me >>>= 7;
        if (ye >= Ye) throw new Error("RLE buffer overflow");
        for (Pe[ye++] = Me, Ne >>>= 0; ye < Ye && Ne >= 128;) Pe[ye++] = 128 + (127 & Ne), Ne >>>= 7;
        if (ye >= Ye) throw new Error("RLE buffer overflow");
        Pe[ye++] = Ne
      }
      return Pe
    }, Pe.decode = function(ee, Pe) {
      for (var Ne, Me, qe, ye, Ye = Pe.length, te = ee.length, le = 0, se = 0; se < te;) {
        for (Ne = 0, Me = 0; se < te && ee[se] >= 128;) Ne += (127 & ee[se++]) << Me, Me += 7;
        if (Ne += ee[se++] << Me, se >= te) throw new Error("RLE buffer underrun");
        if (le + Ne > Ye) throw new Error("Chunk buffer overflow");
        for (qe = 0, Me = 0; se < te && ee[se] >= 128;) qe += (127 & ee[se++]) << Me, Me += 7;
        if (se >= te) throw new Error("RLE buffer underrun");
        for (qe += ee[se++] << Me, ye = 0; ye < Ne; ++ye) Pe[le++] = qe
      }
      return Pe
    }
  },
  42906: (ee, Pe) => {
    function Ne(ee) {
      var Pe = 32;
      return (ee &= -ee) && Pe--, 65535 & ee && (Pe -= 16), 16711935 & ee && (Pe -= 8), 252645135 & ee && (Pe -= 4), 858993459 & ee && (Pe -= 2), 1431655765 & ee && (Pe -= 1), Pe
    }
    Pe.INT_BITS = 32, Pe.INT_MAX = 2147483647, Pe.INT_MIN = -1 << 31, Pe.sign = function(ee) {
      return (ee > 0) - (ee < 0)
    }, Pe.abs = function(ee) {
      var Pe = ee >> 31;
      return (ee ^ Pe) - Pe
    }, Pe.min = function(ee, Pe) {
      return Pe ^ (ee ^ Pe) & -(ee < Pe)
    }, Pe.max = function(ee, Pe) {
      return ee ^ (ee ^ Pe) & -(ee < Pe)
    }, Pe.isPow2 = function(ee) {
      return !(ee & ee - 1) && !!ee
    }, Pe.log2 = function(ee) {
      var Pe, Ne;
      return Pe = (ee > 65535) << 4, Pe |= Ne = ((ee >>>= Pe) > 255) << 3, Pe |= Ne = ((ee >>>= Ne) > 15) << 2, (Pe |= Ne = ((ee >>>= Ne) > 3) << 1) | (ee >>>= Ne) >> 1
    }, Pe.log10 = function(ee) {
      return ee >= 1e9 ? 9 : ee >= 1e8 ? 8 : ee >= 1e7 ? 7 : ee >= 1e6 ? 6 : ee >= 1e5 ? 5 : ee >= 1e4 ? 4 : ee >= 1e3 ? 3 : ee >= 100 ? 2 : ee >= 10 ? 1 : 0
    }, Pe.popCount = function(ee) {
      return 16843009 * ((ee = (858993459 & (ee -= ee >>> 1 & 1431655765)) + (ee >>> 2 & 858993459)) + (ee >>> 4) & 252645135) >>> 24
    }, Pe.countTrailingZeros = Ne, Pe.nextPow2 = function(ee) {
      return ee += 0 === ee, --ee, ee |= ee >>> 1, ee |= ee >>> 2, ee |= ee >>> 4, ee |= ee >>> 8, (ee |= ee >>> 16) + 1
    }, Pe.prevPow2 = function(ee) {
      return ee |= ee >>> 1, ee |= ee >>> 2, ee |= ee >>> 4, ee |= ee >>> 8, (ee |= ee >>> 16) - (ee >>> 1)
    }, Pe.parity = function(ee) {
      return ee ^= ee >>> 16, ee ^= ee >>> 8, ee ^= ee >>> 4, 27030 >>> (ee &= 15) & 1
    };
    var Me = new Array(256);
    ! function(ee) {
      for (var Pe = 0; Pe < 256; ++Pe) {
        var Ne = Pe,
          Me = Pe,
          qe = 7;
        for (Ne >>>= 1; Ne; Ne >>>= 1) Me <<= 1, Me |= 1 & Ne, --qe;
        ee[Pe] = Me << qe & 255
      }
    }(Me), Pe.reverse = function(ee) {
      return Me[255 & ee] << 24 | Me[ee >>> 8 & 255] << 16 | Me[ee >>> 16 & 255] << 8 | Me[ee >>> 24 & 255]
    }, Pe.interleave2 = function(ee, Pe) {
      return (ee = 1431655765 & ((ee = 858993459 & ((ee = 252645135 & ((ee = 16711935 & ((ee &= 65535) | ee << 8)) | ee << 4)) | ee << 2)) | ee << 1)) | (Pe = 1431655765 & ((Pe = 858993459 & ((Pe = 252645135 & ((Pe = 16711935 & ((Pe &= 65535) | Pe << 8)) | Pe << 4)) | Pe << 2)) | Pe << 1)) << 1
    }, Pe.deinterleave2 = function(ee, Pe) {
      return (ee = 65535 & ((ee = 16711935 & ((ee = 252645135 & ((ee = 858993459 & ((ee = ee >>> Pe & 1431655765) | ee >>> 1)) | ee >>> 2)) | ee >>> 4)) | ee >>> 16)) << 16 >> 16
    }, Pe.interleave3 = function(ee, Pe, Ne) {
      return ee = 1227133513 & ((ee = 3272356035 & ((ee = 251719695 & ((ee = 4278190335 & ((ee &= 1023) | ee << 16)) | ee << 8)) | ee << 4)) | ee << 2), (ee |= (Pe = 1227133513 & ((Pe = 3272356035 & ((Pe = 251719695 & ((Pe = 4278190335 & ((Pe &= 1023) | Pe << 16)) | Pe << 8)) | Pe << 4)) | Pe << 2)) << 1) | (Ne = 1227133513 & ((Ne = 3272356035 & ((Ne = 251719695 & ((Ne = 4278190335 & ((Ne &= 1023) | Ne << 16)) | Ne << 8)) | Ne << 4)) | Ne << 2)) << 2
    }, Pe.deinterleave3 = function(ee, Pe) {
      return (ee = 1023 & ((ee = 4278190335 & ((ee = 251719695 & ((ee = 3272356035 & ((ee = ee >>> Pe & 1227133513) | ee >>> 2)) | ee >>> 4)) | ee >>> 8)) | ee >>> 16)) << 22 >> 22
    }, Pe.nextCombination = function(ee) {
      var Pe = ee | ee - 1;
      return Pe + 1 | (~Pe & -~Pe) - 1 >>> Ne(ee) + 1
    }
  },
  44612: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => he,
      d: () => Re,
      e: () => Le,
      g: () => le,
      h: () => xe,
      j: () => Qe,
      l: () => se
    });
    var Me = Ne(43110),
      qe = Ne(43184),
      ye = Ne(43127);
    class Ye {
      constructor(ee, Pe, Ne) {
        this.name = ee, this.from = Pe, this.to = Ne
      }
      clone() {
        return new Ye(this.name, this.from, this.to)
      }
    }
    var te = Ne(43170);
    const le = Object.freeze(new Me.g(0, 0, 0, 0)),
      se = Object.freeze(Me.q.Zero()),
      Qe = Object.freeze(Me.o.Zero()),
      xe = Object.freeze(te.c.Zero()),
      Re = Object.freeze(qe.d.Black()),
      Le = Object.freeze(new qe.f(0, 0, 0, 0)),
      me = {
        key: 0,
        repeatCount: 0,
        Gy: 2
      };
    class he {
      static _PrepareAnimation(ee, Pe, Ne, ye, Ye, le, se, Qe) {
        let xe;
        if (!isNaN(parseFloat(Ye)) && isFinite(Ye) ? xe = he.ANIMATIONTYPE_FLOAT : Ye instanceof Me.g ? xe = he.ANIMATIONTYPE_QUATERNION : Ye instanceof Me.q ? xe = he.ANIMATIONTYPE_VECTOR3 : Ye instanceof Me.o ? xe = he.ANIMATIONTYPE_VECTOR2 : Ye instanceof qe.d ? xe = he.ANIMATIONTYPE_COLOR3 : Ye instanceof qe.f ? xe = he.ANIMATIONTYPE_COLOR4 : Ye instanceof te.c && (xe = he.ANIMATIONTYPE_SIZE), void 0 == xe) return null;
        const Re = new he(ee, Pe, Ne, xe, se),
          Le = [{
            frame: 0,
            value: Ye
          }, {
            frame: ye,
            value: le
          }];
        return Re.setKeys(Le), void 0 !== Qe && Re.setEasingFunction(Qe), Re
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const ee of this._runtimeAnimations)
          if (!ee.isStopped()) return !0;
        return !1
      }
      constructor(ee, Pe, Ne, Me, qe, ye) {
        this.name = ee, this.targetProperty = Pe, this.framePerSecond = Ne, this.dataType = Me, this.Gy = qe, this.enableBlending = ye, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = Pe.split("."), this.dataType = Me, this.Gy = void 0 === qe ? he.ANIMATIONLOOPMODE_CYCLE : qe, this.uniqueId = he._UniqueIdGenerator++
      }
      toString(ee) {
        let Pe = "Name: " + this.name + ", property: " + this.targetProperty;
        if (Pe += ", datatype: " + ["Float", "Cz", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], Pe += ", nKeys: " + (this._keys ? this._keys.length : "none"), Pe += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), ee) {
          Pe += ", Ranges: {";
          let ee = !0;
          for (const Ne in this._ranges) ee || (Pe += ", "), ee = !1, Pe += Ne;
          Pe += "}"
        }
        return Pe
      }
      addEvent(ee) {
        this._events.push(ee), this._events.sort(((ee, Pe) => ee.frame - Pe.frame))
      }
      removeEvents(ee) {
        for (let Pe = 0; Pe < this._events.length; Pe++) this._events[Pe].frame === ee && (this._events.splice(Pe, 1), Pe--)
      }
      getEvents() {
        return this._events
      }
      createRange(ee, Pe, Ne) {
        this._ranges[ee] || (this._ranges[ee] = new Ye(ee, Pe, Ne))
      }
      deleteRange(ee) {
        let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Ne = this._ranges[ee];
        if (Ne) {
          if (Pe) {
            const ee = Ne.from,
              Pe = Ne.to;
            for (let Ne = this._keys.length - 1; Ne >= 0; Ne--) this._keys[Ne].frame >= ee && this._keys[Ne].frame <= Pe && this._keys.splice(Ne, 1)
          }
          this._ranges[ee] = null
        }
      }
      getRange(ee) {
        return this._ranges[ee]
      }
      getKeys() {
        return this._keys
      }
      getHighestFrame() {
        let ee = 0;
        for (let Pe = 0, Ne = this._keys.length; Pe < Ne; Pe++) ee < this._keys[Pe].frame && (ee = this._keys[Pe].frame);
        return ee
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(ee) {
        this._easingFunction = ee
      }
      floatInterpolateFunction(ee, Pe, Ne) {
        return (0, ye.i)(ee, Pe, Ne)
      }
      floatInterpolateFunctionWithTangents(ee, Pe, Ne, Me, qe) {
        return (0, ye.f)(ee, Pe, Ne, Me, qe)
      }
      quaternionInterpolateFunction(ee, Pe, Ne) {
        return Me.g.Slerp(ee, Pe, Ne)
      }
      quaternionInterpolateFunctionWithTangents(ee, Pe, Ne, qe, ye) {
        return Me.g.Hermite(ee, Pe, Ne, qe, ye).normalize()
      }
      vector3InterpolateFunction(ee, Pe, Ne) {
        return Me.q.Lerp(ee, Pe, Ne)
      }
      vector3InterpolateFunctionWithTangents(ee, Pe, Ne, qe, ye) {
        return Me.q.Hermite(ee, Pe, Ne, qe, ye)
      }
      vector2InterpolateFunction(ee, Pe, Ne) {
        return Me.o.Lerp(ee, Pe, Ne)
      }
      vector2InterpolateFunctionWithTangents(ee, Pe, Ne, qe, ye) {
        return Me.o.Hermite(ee, Pe, Ne, qe, ye)
      }
      sizeInterpolateFunction(ee, Pe, Ne) {
        return te.c.Lerp(ee, Pe, Ne)
      }
      color3InterpolateFunction(ee, Pe, Ne) {
        return qe.d.Lerp(ee, Pe, Ne)
      }
      color3InterpolateFunctionWithTangents(ee, Pe, Ne, Me, ye) {
        return qe.d.Hermite(ee, Pe, Ne, Me, ye)
      }
      color4InterpolateFunction(ee, Pe, Ne) {
        return qe.f.Lerp(ee, Pe, Ne)
      }
      color4InterpolateFunctionWithTangents(ee, Pe, Ne, Me, ye) {
        return qe.f.Hermite(ee, Pe, Ne, Me, ye)
      }
      _getKeyValue(ee) {
        return "function" === typeof ee ? ee() : ee
      }
      evaluate(ee) {
        return me.key = 0, this._interpolate(ee, me)
      }
      _interpolate(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (Pe.Gy === he.ANIMATIONLOOPMODE_CONSTANT && Pe.repeatCount > 0) return Pe.highLimitValue.clone ? Pe.highLimitValue.clone() : Pe.highLimitValue;
        const Me = this._keys;
        let qe;
        if (this._coreAnimation) qe = this._coreAnimation._key;
        else {
          const ye = Me.length;
          for (qe = Pe.key; qe >= 0 && ee < Me[qe].frame;) --qe;
          for (; qe + 1 <= ye - 1 && ee >= Me[qe + 1].frame;) ++qe;
          if (Pe.key = qe, qe < 0) return Ne ? void 0 : this._getKeyValue(Me[0].value);
          if (qe + 1 > ye - 1) return Ne ? void 0 : this._getKeyValue(Me[ye - 1].value);
          this._key = qe
        }
        const ye = Me[qe],
          Ye = Me[qe + 1];
        if (Ne && (ee === ye.frame || ee === Ye.frame)) return;
        const te = this._getKeyValue(ye.value),
          me = this._getKeyValue(Ye.value);
        if (1 === ye.interpolation) return Ye.frame > ee ? te : me;
        const ue = void 0 !== ye.outTangent && void 0 !== Ye.inTangent,
          He = Ye.frame - ye.frame;
        let Xe = (ee - ye.frame) / He;
        const de = ye.easingFunction || this.getEasingFunction();
        switch (de && (Xe = de.ease(Xe)), this.dataType) {
          case he.ANIMATIONTYPE_FLOAT: {
            const ee = ue ? this.floatInterpolateFunctionWithTangents(te, ye.outTangent * He, me, Ye.inTangent * He, Xe) : this.floatInterpolateFunction(te, me, Xe);
            switch (Pe.Gy) {
              case he.ANIMATIONLOOPMODE_CYCLE:
              case he.ANIMATIONLOOPMODE_CONSTANT:
              case he.ANIMATIONLOOPMODE_YOYO:
                return ee;
              case he.ANIMATIONLOOPMODE_RELATIVE:
              case he.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (Pe.offsetValue ?? 0) * Pe.repeatCount + ee
            }
            break
          }
          case he.ANIMATIONTYPE_QUATERNION: {
            const ee = ue ? this.quaternionInterpolateFunctionWithTangents(te, ye.outTangent.scale(He), me, Ye.inTangent.scale(He), Xe) : this.quaternionInterpolateFunction(te, me, Xe);
            switch (Pe.Gy) {
              case he.ANIMATIONLOOPMODE_CYCLE:
              case he.ANIMATIONLOOPMODE_CONSTANT:
              case he.ANIMATIONLOOPMODE_YOYO:
                return ee;
              case he.ANIMATIONLOOPMODE_RELATIVE:
              case he.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ee.addInPlace((Pe.offsetValue || le).scale(Pe.repeatCount))
            }
            return ee
          }
          case he.ANIMATIONTYPE_VECTOR3: {
            const ee = ue ? this.vector3InterpolateFunctionWithTangents(te, ye.outTangent.scale(He), me, Ye.inTangent.scale(He), Xe) : this.vector3InterpolateFunction(te, me, Xe);
            switch (Pe.Gy) {
              case he.ANIMATIONLOOPMODE_CYCLE:
              case he.ANIMATIONLOOPMODE_CONSTANT:
              case he.ANIMATIONLOOPMODE_YOYO:
                return ee;
              case he.ANIMATIONLOOPMODE_RELATIVE:
              case he.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ee.add((Pe.offsetValue || se).scale(Pe.repeatCount))
            }
            break
          }
          case he.ANIMATIONTYPE_VECTOR2: {
            const ee = ue ? this.vector2InterpolateFunctionWithTangents(te, ye.outTangent.scale(He), me, Ye.inTangent.scale(He), Xe) : this.vector2InterpolateFunction(te, me, Xe);
            switch (Pe.Gy) {
              case he.ANIMATIONLOOPMODE_CYCLE:
              case he.ANIMATIONLOOPMODE_CONSTANT:
              case he.ANIMATIONLOOPMODE_YOYO:
                return ee;
              case he.ANIMATIONLOOPMODE_RELATIVE:
              case he.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ee.add((Pe.offsetValue || Qe).scale(Pe.repeatCount))
            }
            break
          }
          case he.ANIMATIONTYPE_SIZE:
            switch (Pe.Gy) {
              case he.ANIMATIONLOOPMODE_CYCLE:
              case he.ANIMATIONLOOPMODE_CONSTANT:
              case he.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(te, me, Xe);
              case he.ANIMATIONLOOPMODE_RELATIVE:
              case he.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(te, me, Xe).add((Pe.offsetValue || xe).scale(Pe.repeatCount))
            }
            break;
          case he.ANIMATIONTYPE_COLOR3: {
            const ee = ue ? this.color3InterpolateFunctionWithTangents(te, ye.outTangent.scale(He), me, Ye.inTangent.scale(He), Xe) : this.color3InterpolateFunction(te, me, Xe);
            switch (Pe.Gy) {
              case he.ANIMATIONLOOPMODE_CYCLE:
              case he.ANIMATIONLOOPMODE_CONSTANT:
              case he.ANIMATIONLOOPMODE_YOYO:
                return ee;
              case he.ANIMATIONLOOPMODE_RELATIVE:
              case he.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ee.add((Pe.offsetValue || Re).scale(Pe.repeatCount))
            }
            break
          }
          case he.ANIMATIONTYPE_COLOR4: {
            const ee = ue ? this.color4InterpolateFunctionWithTangents(te, ye.outTangent.scale(He), me, Ye.inTangent.scale(He), Xe) : this.color4InterpolateFunction(te, me, Xe);
            switch (Pe.Gy) {
              case he.ANIMATIONLOOPMODE_CYCLE:
              case he.ANIMATIONLOOPMODE_CONSTANT:
              case he.ANIMATIONLOOPMODE_YOYO:
                return ee;
              case he.ANIMATIONLOOPMODE_RELATIVE:
              case he.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ee.add((Pe.offsetValue || Le).scale(Pe.repeatCount))
            }
            break
          }
          case he.ANIMATIONTYPE_MATRIX:
            switch (Pe.Gy) {
              case he.ANIMATIONLOOPMODE_CYCLE:
              case he.ANIMATIONLOOPMODE_CONSTANT:
              case he.ANIMATIONLOOPMODE_YOYO:
                return he.AllowMatricesInterpolation ? this.matrixInterpolateFunction(te, me, Xe, Pe.workValue) : te;
              case he.ANIMATIONLOOPMODE_RELATIVE:
              case he.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return te
            }
        }
        return 0
      }
      matrixInterpolateFunction(ee, Pe, Ne, qe) {
        return he.AllowMatrixDecomposeForInterpolation ? qe ? (Me.c.DecomposeLerpToRef(ee, Pe, Ne, qe), qe) : Me.c.DecomposeLerp(ee, Pe, Ne) : qe ? (Me.c.LerpToRef(ee, Pe, Ne, qe), qe) : Me.c.Lerp(ee, Pe, Ne)
      }
      clone() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Pe = new he(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.Gy);
        if (Pe.enableBlending = this.enableBlending, Pe.blendingSpeed = this.blendingSpeed, this._keys && Pe.setKeys(this._keys, !1, ee), this._ranges) {
          Pe._ranges = {};
          for (const ee in this._ranges) {
            const Ne = this._ranges[ee];
            Ne && (Pe._ranges[ee] = Ne.clone())
          }
        }
        return Pe
      }
      setKeys(ee) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = ee;
        else if (this._keys = ee.slice(0), Pe)
          for (let Ne = 0; Ne < this._keys.length; Ne++) {
            const ee = this._keys[Ne];
            this._keys[Ne] = {
              frame: ee.frame,
              value: ee.value.clone ? ee.value.clone() : ee.value,
              inTangent: ee.inTangent && ee.inTangent.clone ? ee.inTangent.clone() : ee.inTangent,
              outTangent: ee.outTangent && ee.outTangent.clone ? ee.outTangent.clone() : ee.outTangent,
              interpolation: ee.interpolation,
              lockedTangent: ee.lockedTangent,
              easingFunction: ee.easingFunction
            }
          }
      }
      createKeyForFrame(ee) {
        me.key = 0;
        const Pe = this._interpolate(ee, me, !0);
        if (!Pe) return this._keys[me.key].frame === ee ? me.key : me.key + 1;
        const Ne = {
          frame: ee,
          value: Pe.clone ? Pe.clone() : Pe
        };
        return this._keys.splice(me.key + 1, 0, Ne), me.key + 1
      }
      serialize() {
        const ee = {};
        ee.name = this.name, ee.property = this.targetProperty, ee.framePerSecond = this.framePerSecond, ee.dataType = this.dataType, ee.loopBehavior = this.Gy, ee.enableBlending = this.enableBlending, ee.blendingSpeed = this.blendingSpeed;
        const Pe = this.dataType;
        ee.keys = [];
        const Ne = this.getKeys();
        for (let Me = 0; Me < Ne.length; Me++) {
          const qe = Ne[Me],
            ye = {};
          switch (ye.frame = qe.frame, Pe) {
            case he.ANIMATIONTYPE_FLOAT:
              ye.values = [qe.value], void 0 !== qe.inTangent && ye.values.push(qe.inTangent), void 0 !== qe.outTangent && (void 0 === qe.inTangent && ye.values.push(void 0), ye.values.push(qe.outTangent)), void 0 !== qe.interpolation && (void 0 === qe.inTangent && ye.values.push(void 0), void 0 === qe.outTangent && ye.values.push(void 0), ye.values.push(qe.interpolation));
              break;
            case he.ANIMATIONTYPE_QUATERNION:
            case he.ANIMATIONTYPE_MATRIX:
            case he.ANIMATIONTYPE_VECTOR3:
            case he.ANIMATIONTYPE_COLOR3:
            case he.ANIMATIONTYPE_COLOR4:
              ye.values = qe.value.wNe(), void 0 != qe.inTangent && ye.values.push(qe.inTangent.wNe()), void 0 != qe.outTangent && (void 0 === qe.inTangent && ye.values.push(void 0), ye.values.push(qe.outTangent.wNe())), void 0 !== qe.interpolation && (void 0 === qe.inTangent && ye.values.push(void 0), void 0 === qe.outTangent && ye.values.push(void 0), ye.values.push(qe.interpolation))
          }
          ee.keys.push(ye)
        }
        ee.FR = [];
        for (const Me in this._ranges) {
          const Pe = this._ranges[Me];
          if (!Pe) continue;
          const Ne = {};
          Ne.name = Me, Ne.from = Pe.from, Ne.to = Pe.to, ee.FR.push(Ne)
        }
        return ee
      }
      static _UniversalLerp(ee, Pe, Ne) {
        const Me = ee.constructor;
        return Me.Lerp ? Me.Lerp(ee, Pe, Ne) : Me.Slerp ? Me.Slerp(ee, Pe, Ne) : ee.toFixed ? ee * (1 - Ne) + Ne * Pe : Pe
      }
    }
    he._UniqueIdGenerator = 0, he.AllowMatricesInterpolation = !1, he.AllowMatrixDecomposeForInterpolation = !0, he.InheritOriginalValueFromActiveAnimations = !1, he.SnippetUrl = "https://snippet.babylonjs.com", he.ANIMATIONTYPE_FLOAT = 0, he.ANIMATIONTYPE_VECTOR3 = 1, he.ANIMATIONTYPE_QUATERNION = 2, he.ANIMATIONTYPE_MATRIX = 3, he.ANIMATIONTYPE_COLOR3 = 4, he.ANIMATIONTYPE_COLOR4 = 7, he.ANIMATIONTYPE_VECTOR2 = 5, he.ANIMATIONTYPE_SIZE = 6, he.ANIMATIONLOOPMODE_RELATIVE = 0, he.ANIMATIONLOOPMODE_CYCLE = 1, he.ANIMATIONLOOPMODE_CONSTANT = 2, he.ANIMATIONLOOPMODE_YOYO = 4, he.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5
  },
  45482: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me.d,
      f: () => Me.o
    });
    var Me = Ne(43286);
    (0, Me.h)()
  },
  44610: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ge
    });
    var Me, qe = Ne(43148),
      ye = Ne(43155),
      Ye = Ne(42938),
      te = Ne(43110),
      le = Ne(43127),
      se = Ne(43372),
      Qe = Ne(43531),
      xe = Ne(43318),
      Re = Ne(43031),
      Le = Ne(43117);
    class me {
      constructor() {
        this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / 0, this._cameraRotationSpeed = 0, this._lastFrameRadius = 0
      }
      get name() {
        return "AutoRotation"
      }
      set zoomStopsAnimation(ee) {
        this._zoomStopsAnimation = ee
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set idleRotationSpeed(ee) {
        this._idleRotationSpeed = ee
      }
      get idleRotationSpeed() {
        return this._idleRotationSpeed
      }
      set idleRotationWaitTime(ee) {
        this._idleRotationWaitTime = ee
      }
      get idleRotationWaitTime() {
        return this._idleRotationWaitTime
      }
      set idleRotationSpinupTime(ee) {
        this._idleRotationSpinupTime = ee
      }
      get idleRotationSpinupTime() {
        return this._idleRotationSpinupTime
      }
      get rotationInProgress() {
        return Math.abs(this._cameraRotationSpeed) > 0
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(ee) {
        this._attachedCamera = ee;
        const Pe = this._attachedCamera.W4();
        this._onPrePointerObservableObserver = Pe.onPrePointerObservable.add((ee => {
          ee.type !== xe.c.POINTERDOWN ? ee.type === xe.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onAfterCheckInputsObserver = ee.onAfterCheckInputsObservable.add((() => {
          if (this._reachTargetAlpha()) return;
          const ee = Re.e.Now;
          let Pe = 0;
          null != this._lastFrameTime && (Pe = ee - this._lastFrameTime), this._lastFrameTime = ee, this._applyUserInteraction();
          const Ne = ee - this._lastInteractionTime - this._idleRotationWaitTime,
            Me = Math.max(Math.min(Ne / this._idleRotationSpinupTime, 1), 0);
          this._cameraRotationSpeed = this._idleRotationSpeed * Me, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (Pe / 1e3))
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const ee = this._attachedCamera.W4();
        this._onPrePointerObservableObserver && ee.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
      }
      resetLastInteractionTime(ee) {
        this._lastInteractionTime = ee ?? Re.e.Now
      }
      _reachTargetAlpha() {
        return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < Le.d
      }
      _userIsZooming() {
        return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
      }
      _shouldAnimationStopForInteraction() {
        if (!this._attachedCamera) return !1;
        let ee = !1;
        return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (ee = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? ee : this._userIsZooming()
      }
      _applyUserInteraction() {
        this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = Re.e.Now)
      }
      _userIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }! function(ee) {
      ee[ee.CW = 0] = "CW", ee[ee.CCW = 1] = "CCW"
    }(Me || (Me = {}));
    class he {
      constructor() {
        this._easingMode = he.EASINGMODE_EASEIN
      }
      setEasingMode(ee) {
        const Pe = Math.min(Math.max(ee, 0), 2);
        this._easingMode = Pe
      }
      getEasingMode() {
        return this._easingMode
      }
      easeInCore(ee) {
        throw new Error("You must implement this method")
      }
      ease(ee) {
        switch (this._easingMode) {
          case he.EASINGMODE_EASEIN:
            return this.easeInCore(ee);
          case he.EASINGMODE_EASEOUT:
            return 1 - this.easeInCore(1 - ee)
        }
        return ee >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - ee))) + .5 : .5 * this.easeInCore(2 * ee)
      }
    }
    he.EASINGMODE_EASEIN = 0, he.EASINGMODE_EASEOUT = 1, he.EASINGMODE_EASEINOUT = 2;
    var ue = Ne(44612);
    class He {
      constructor() {
        this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
      }
      get name() {
        return "Bouncing"
      }
      get autoTransitionRange() {
        return this._autoTransitionRange
      }
      set autoTransitionRange(ee) {
        if (this._autoTransitionRange === ee) return;
        this._autoTransitionRange = ee;
        const Pe = this._attachedCamera;
        Pe && (ee ? this._onMeshTargetChangedObserver = Pe.onMeshTargetChangedObservable.add((ee => {
          if (ee && (ee.computeWorldMatrix(!0), ee.o4)) {
            const Pe = ee.o4().diagonalLength;
            this.lowerRadiusTransitionRange = .05 * Pe, this.upperRadiusTransitionRange = .05 * Pe
          }
        })) : this._onMeshTargetChangedObserver && Pe.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(ee) {
        this._attachedCamera = ee, this._onAfterCheckInputsObserver = ee.onAfterCheckInputsObservable.add((() => {
          this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTransitionRange))
        }))
      }
      detach() {
        this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null)
      }
      _isRadiusAtLimit(ee) {
        return !!this._attachedCamera && (this._attachedCamera.radius === ee && !this._radiusIsAnimating)
      }
      _applyBoundRadiusAnimation(ee) {
        if (!this._attachedCamera) return;
        this._radiusBounceTransition || (He.EasingFunction.setEasingMode(He.EasingMode), this._radiusBounceTransition = ue.c.CreateAnimation("radius", ue.c.ANIMATIONTYPE_FLOAT, 60, He.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attachedCamera.wheelPrecision = 1 / 0, this._attachedCamera.inertialRadiusOffset = 0, this.stopAllAnimations(), this._radiusIsAnimating = !0;
        const Pe = ue.c.TransitionTo("radius", this._attachedCamera.radius + ee, this._attachedCamera, this._attachedCamera.W4(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
        Pe && this._animatables.push(Pe)
      }
      _clearAnimationLocks() {
        this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
      }
    }
    He.EasingFunction = new class extends he {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        super(), this.amplitude = ee
      }
      easeInCore(ee) {
        const Pe = Math.max(0, this.amplitude);
        return Math.pow(ee, 3) - ee * Pe * Math.sin(3.141592653589793 * ee)
      }
    }(.3), He.EasingMode = he.EASINGMODE_EASEOUT;
    class Xe {
      constructor() {
        this.onTargetFramingAnimationEndObservable = new Ye.b, this._mode = Xe.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1, this._framingTime = 1500, this.autoCorrectCameraLimitsAndSensibility = !0, this._attachedCamera = null, this._isPointerDown = !1, this._lastInteractionTime = -1 / 0, this._animatables = new Array, this._betaIsAnimating = !1
      }
      get name() {
        return "Framing"
      }
      set mode(ee) {
        this._mode = ee
      }
      get mode() {
        return this._mode
      }
      set radiusScale(ee) {
        this._radiusScale = ee
      }
      get radiusScale() {
        return this._radiusScale
      }
      set positionScale(ee) {
        this._positionScale = ee
      }
      get positionScale() {
        return this._positionScale
      }
      set defaultElevation(ee) {
        this._defaultElevation = ee
      }
      get defaultElevation() {
        return this._defaultElevation
      }
      set elevationReturnTime(ee) {
        this._elevationReturnTime = ee
      }
      get elevationReturnTime() {
        return this._elevationReturnTime
      }
      set elevationReturnWaitTime(ee) {
        this._elevationReturnWaitTime = ee
      }
      get elevationReturnWaitTime() {
        return this._elevationReturnWaitTime
      }
      set zoomStopsAnimation(ee) {
        this._zoomStopsAnimation = ee
      }
      get zoomStopsAnimation() {
        return this._zoomStopsAnimation
      }
      set framingTime(ee) {
        this._framingTime = ee
      }
      get framingTime() {
        return this._framingTime
      }
      get attachedNode() {
        return this._attachedCamera
      }
      init() {}
      attach(ee) {
        this._attachedCamera = ee;
        const Pe = this._attachedCamera.W4();
        Xe.EasingFunction.setEasingMode(Xe.EasingMode), this._onPrePointerObservableObserver = Pe.onPrePointerObservable.add((ee => {
          ee.type !== xe.c.POINTERDOWN ? ee.type === xe.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
        })), this._onMeshTargetChangedObserver = ee.onMeshTargetChangedObservable.add((ee => {
          ee && ee.o4 && this.zoomOnMesh(ee, void 0, (() => {
            this.onTargetFramingAnimationEndObservable.notifyObservers()
          }))
        })), this._onAfterCheckInputsObserver = ee.onAfterCheckInputsObservable.add((() => {
          this._applyUserInteraction(), this._maintainCameraAboveGround()
        }))
      }
      detach() {
        if (!this._attachedCamera) return;
        const ee = this._attachedCamera.W4();
        this._onPrePointerObservableObserver && ee.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver), this._attachedCamera = null
      }
      zoomOnMesh(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        ee.computeWorldMatrix(!0);
        const Me = ee.o4().boundingBox;
        this.zoomOnBoundingInfo(Me.minimumWorld, Me.maximumWorld, Pe, Ne)
      }
      zoomOnMeshHierarchy(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        ee.computeWorldMatrix(!0);
        const Me = ee.getHierarchyBoundingVectors(!0);
        this.zoomOnBoundingInfo(Me.min, Me.max, Pe, Ne)
      }
      zoomOnMeshesHierarchy(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Me = new te.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          qe = new te.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        for (let ye = 0; ye < ee.length; ye++) {
          const Pe = ee[ye].getHierarchyBoundingVectors(!0);
          te.q.CheckExtends(Pe.min, Me, qe), te.q.CheckExtends(Pe.max, Me, qe)
        }
        this.zoomOnBoundingInfo(Me, qe, Pe, Ne)
      }
      zoomOnBoundingInfo(ee, Pe) {
        let Ne, Me = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (!this._attachedCamera) return !1;
        const ye = ee.y,
          Ye = ye + (Pe.y - ye) * this._positionScale,
          le = Pe.subtract(ee).scale(.5);
        if (!isFinite(Ye)) return !1;
        if (Me) Ne = new te.q(0, Ye, 0);
        else {
          const Pe = ee.add(le);
          Ne = new te.q(Pe.x, Ye, Pe.z)
        }
        this._vectorTransition || (this._vectorTransition = ue.c.CreateAnimation("target", ue.c.ANIMATIONTYPE_VECTOR3, 60, Xe.EasingFunction)), this._betaIsAnimating = !0;
        let se = ue.c.TransitionTo("target", Ne, this._attachedCamera, this._attachedCamera.W4(), 60, this._vectorTransition, this._framingTime);
        se && this._animatables.push(se);
        let Qe = 0;
        if (this._mode === Xe.FitFrustumSidesMode) {
          const Ne = this._calculateLowerRadiusFromModelBoundingSphere(ee, Pe);
          this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = le.length() + this._attachedCamera.minZ), Qe = Ne
        } else this._mode === Xe.IgnoreBoundsSizeMode && (Qe = this._calculateLowerRadiusFromModelBoundingSphere(ee, Pe), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera.minZ));
        if (this.autoCorrectCameraLimitsAndSensibility) {
          const Ne = Pe.subtract(ee).length();
          this._attachedCamera.panningSensibility = 5e3 / Ne, this._attachedCamera.wheelPrecision = 100 / Qe
        }
        return this._radiusTransition || (this._radiusTransition = ue.c.CreateAnimation("radius", ue.c.ANIMATIONTYPE_FLOAT, 60, Xe.EasingFunction)), se = ue.c.TransitionTo("radius", Qe, this._attachedCamera, this._attachedCamera.W4(), 60, this._radiusTransition, this._framingTime, (() => {
          this.stopAllAnimations(), qe && qe(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
        })), se && this._animatables.push(se), !0
      }
      _calculateLowerRadiusFromModelBoundingSphere(ee, Pe) {
        const Ne = this._attachedCamera;
        if (!Ne) return 0;
        let Me = Ne._calculateLowerRadiusFromModelBoundingSphere(ee, Pe, this._radiusScale);
        return Ne.lowerRadiusLimit && this._mode === Xe.IgnoreBoundsSizeMode && (Me = Me < Ne.lowerRadiusLimit ? Ne.lowerRadiusLimit : Me), Ne.upperRadiusLimit && (Me = Me > Ne.upperRadiusLimit ? Ne.upperRadiusLimit : Me), Me
      }
      _maintainCameraAboveGround() {
        if (this._elevationReturnTime < 0) return;
        const ee = Re.e.Now - this._lastInteractionTime,
          Pe = .5 * Math.PI - this._defaultElevation,
          Ne = .5 * Math.PI;
        if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > Ne && ee >= this._elevationReturnWaitTime) {
          this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = ue.c.CreateAnimation("beta", ue.c.ANIMATIONTYPE_FLOAT, 60, Xe.EasingFunction));
          const ee = ue.c.TransitionTo("beta", Pe, this._attachedCamera, this._attachedCamera.W4(), 60, this._betaTransition, this._elevationReturnTime, (() => {
            this._clearAnimationLocks(), this.stopAllAnimations()
          }));
          ee && this._animatables.push(ee)
        }
      }
      _clearAnimationLocks() {
        this._betaIsAnimating = !1
      }
      _applyUserInteraction() {
        this.isUserIsMoving && (this._lastInteractionTime = Re.e.Now, this.stopAllAnimations(), this._clearAnimationLocks())
      }
      stopAllAnimations() {
        for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
      }
      get isUserIsMoving() {
        return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPanningY || this._isPointerDown)
      }
    }
    Xe.EasingFunction = new class extends he {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
        super(), this.exponent = ee
      }
      easeInCore(ee) {
        return this.exponent <= 0 ? ee : (Math.exp(this.exponent * ee) - 1) / (Math.exp(this.exponent) - 1)
      }
    }, Xe.EasingMode = he.EASINGMODE_EASEINOUT, Xe.IgnoreBoundsSizeMode = 0, Xe.FitFrustumSidesMode = 1;
    var de = Ne(43366),
      Ve = Ne(43362),
      Fe = Ne(43404),
      Se = Ne(43243);
    let Ze = (() => {
        var ee;
        let Pe, Ne = [],
          Me = [];
        return ee = class {
          constructor() {
            this._currentMousePointerIdDown = -1, this.buttons = (0, qe.l)(this, Ne, [0, 1, 2]), this._pointerInput = (0, qe.l)(this, Me)
          }
          attachControl(ee) {
            ee = Se.f.BackCompatCameraNoPreventDefault(arguments);
            const Pe = this.camera.IH(),
              Ne = Pe.getInputElement();
            let Me = 0,
              qe = null;
            this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = ye => {
              const Ye = ye.event,
                te = "touch" === Ye.pointerType;
              if (ye.type !== xe.c.POINTERMOVE && -1 === this.buttons.indexOf(Ye.button)) return;
              const le = Ye.target;
              if (this._altKey = Ye.altKey, this._ctrlKey = Ye.ctrlKey, this._metaKey = Ye.metaKey, this._shiftKey = Ye.shiftKey, this._buttonsPressed = Ye.buttons, Pe.isPointerLock) {
                const ee = Ye.movementX,
                  Pe = Ye.movementY;
                this.onTouch(null, ee, Pe), this._pointA = null, this._pointB = null
              } else {
                if (ye.type !== xe.c.POINTERDOWN && ye.type !== xe.c.POINTERDOUBLETAP && te && this._pointA?.pointerId !== Ye.pointerId && this._pointB?.pointerId !== Ye.pointerId) return;
                if (ye.type !== xe.c.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !te)
                  if (ye.type === xe.c.POINTERDOUBLETAP) this.onDoubleTap(Ye.pointerType, Ye);
                  else if (ye.type !== xe.c.POINTERUP || this._currentMousePointerIdDown !== Ye.pointerId && !te) {
                  if (ye.type === xe.c.POINTERMOVE)
                    if (ee || Ye.preventDefault(), this._pointA && null === this._pointB) {
                      const ee = Ye.clientX - this._pointA.x,
                        Pe = Ye.clientY - this._pointA.y;
                      this._pointA.x = Ye.clientX, this._pointA.y = Ye.clientY, this.onTouch(this._pointA, ee, Pe)
                    } else if (this._pointA && this._pointB) {
                    const ee = this._pointA.pointerId === Ye.pointerId ? this._pointA : this._pointB;
                    ee.x = Ye.clientX, ee.y = Ye.clientY;
                    const Pe = this._pointA.x - this._pointB.x,
                      Ne = this._pointA.y - this._pointB.y,
                      te = Pe * Pe + Ne * Ne,
                      le = {
                        x: (this._pointA.x + this._pointB.x) / 2,
                        y: (this._pointA.y + this._pointB.y) / 2,
                        pointerId: Ye.pointerId,
                        type: ye.type
                      };
                    this.onMultiTouch(this._pointA, this._pointB, Me, te, qe, le), qe = le, Me = te
                  }
                } else {
                  try {
                    le?.releasePointerCapture(Ye.pointerId)
                  } catch (se) {}
                  te || (this._pointB = null), Pe._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == Ye.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId == Ye.pointerId ? this._pointB = null : this._pointA = this._pointB = null, (0 !== Me || qe) && (this.onMultiTouch(this._pointA, this._pointB, Me, 0, qe, null), Me = 0, qe = null), this._currentMousePointerIdDown = -1, this.onButtonUp(Ye), ee || Ye.preventDefault()
                } else {
                  try {
                    le?.setPointerCapture(Ye.pointerId)
                  } catch (se) {}
                  if (null === this._pointA) this._pointA = {
                    x: Ye.clientX,
                    y: Ye.clientY,
                    pointerId: Ye.pointerId,
                    type: Ye.pointerType,
                    button: Ye.button
                  };
                  else {
                    if (null !== this._pointB) return;
                    this._pointB = {
                      x: Ye.clientX,
                      y: Ye.clientY,
                      pointerId: Ye.pointerId,
                      type: Ye.pointerType,
                      button: Ye.button
                    }
                  } - 1 !== this._currentMousePointerIdDown || te || (this._currentMousePointerIdDown = Ye.pointerId), this.onButtonDown(Ye), ee || (Ye.preventDefault(), Ne && Ne.focus())
                }
              }
            }, this._observer = this.camera.W4()._inputManager._addCameraPointerObserver(this._pointerInput, xe.c.POINTERDOWN | xe.c.POINTERUP | xe.c.POINTERMOVE | xe.c.POINTERDOUBLETAP), this._onLostFocus = () => {
              this._pointA = this._pointB = null, Me = 0, qe = null, this.onLostFocus()
            }, this._contextMenuBind = ee => this.onContextMenu(ee), Ne && Ne.addEventListener("contextmenu", this._contextMenuBind, !1);
            const ye = this.camera.W4().IH().getHostWindow();
            ye && Se.f.RegisterTopRootEvents(ye, [{
              name: "blur",
              handler: this._onLostFocus
            }])
          }
          detachControl() {
            if (this._onLostFocus) {
              const ee = this.camera.W4().IH().getHostWindow();
              ee && Se.f.UnregisterTopRootEvents(ee, [{
                name: "blur",
                handler: this._onLostFocus
              }])
            }
            if (this._observer) {
              if (this.camera.W4()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
                const ee = this.camera.W4().IH().getInputElement();
                ee && ee.removeEventListener("contextmenu", this._contextMenuBind)
              }
              this._onLostFocus = null
            }
            this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._currentMousePointerIdDown = -1
          }
          getClassName() {
            return "BaseCameraPointersInput"
          }
          getSimpleName() {
            return "pointers"
          }
          onDoubleTap(ee, Pe) {}
          onTouch(ee, Pe, Ne) {}
          onMultiTouch(ee, Pe, Ne, Me, qe, ye) {}
          onContextMenu(ee) {
            ee.preventDefault()
          }
          onButtonDown(ee) {}
          onButtonUp(ee) {}
          onLostFocus() {}
        }, (() => {
          const Ye = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Pe = [(0, ye.K)()], (0, qe.j)(null, null, Pe, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: ee => "buttons" in ee,
              get: ee => ee.buttons,
              set: (ee, Pe) => {
                ee.buttons = Pe
              }
            },
            metadata: Ye
          }, Ne, Me), Ye && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ye
          })
        })(), ee
      })(),
      je = (() => {
        var ee;
        let Pe, Ne, Me, Ye = Ze,
          te = [],
          le = [],
          se = [],
          Qe = [],
          xe = [],
          Re = [];
        return ee = class extends Ye {
          constructor() {
            super(...arguments), this.pinchZoom = (0, qe.l)(this, te, !0), this.multiTouchPanning = ((0, qe.l)(this, le), (0, qe.l)(this, se, !0)), this.multiTouchPanAndZoom = ((0, qe.l)(this, Qe), (0, qe.l)(this, xe, !0)), this._isPinching = ((0, qe.l)(this, Re), !1), this._twoFingerActivityCount = 0, this._shouldStartPinchZoom = !1
          }
          _computePinchZoom(ee, Pe) {}
          _computeMultiTouchPanning(ee, Pe) {}
          onMultiTouch(ee, Pe, Ne, Me, qe, ye) {
            0 === Ne && null === qe || 0 === Me && null === ye || (this.multiTouchPanAndZoom ? (this._computePinchZoom(Ne, Me), this._computeMultiTouchPanning(qe, ye)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldStartPinchZoom ? (this._computePinchZoom(Ne, Me), this._isPinching = !0) : this._computeMultiTouchPanning(qe, ye)) : this.multiTouchPanning ? this._computeMultiTouchPanning(qe, ye) : this.pinchZoom && this._computePinchZoom(Ne, Me))
          }
          onButtonUp(ee) {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
          onLostFocus() {
            this._twoFingerActivityCount = 0, this._isPinching = !1
          }
        }, (() => {
          const Le = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ye[Symbol.metadata] ?? null) : void 0;
          Pe = [(0, ye.K)()], Ne = [(0, ye.K)()], Me = [(0, ye.K)()], (0, qe.j)(null, null, Pe, {
            kind: "field",
            name: "pinchZoom",
            static: !1,
            private: !1,
            access: {
              has: ee => "pinchZoom" in ee,
              get: ee => ee.pinchZoom,
              set: (ee, Pe) => {
                ee.pinchZoom = Pe
              }
            },
            metadata: Le
          }, te, le), (0, qe.j)(null, null, Ne, {
            kind: "field",
            name: "multiTouchPanning",
            static: !1,
            private: !1,
            access: {
              has: ee => "multiTouchPanning" in ee,
              get: ee => ee.multiTouchPanning,
              set: (ee, Pe) => {
                ee.multiTouchPanning = Pe
              }
            },
            metadata: Le
          }, se, Qe), (0, qe.j)(null, null, Me, {
            kind: "field",
            name: "multiTouchPanAndZoom",
            static: !1,
            private: !1,
            access: {
              has: ee => "multiTouchPanAndZoom" in ee,
              get: ee => ee.multiTouchPanAndZoom,
              set: (ee, Pe) => {
                ee.multiTouchPanAndZoom = Pe
              }
            },
            metadata: Le
          }, xe, Re), Le && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Le
          })
        })(), ee
      })(),
      Ke = (() => {
        var ee;
        let Pe, Ne, Me, Ye, te, le, se, Qe = je,
          xe = [],
          Re = [],
          Le = [],
          me = [],
          he = [],
          ue = [],
          He = [],
          Xe = [],
          de = [],
          Ve = [],
          Fe = [],
          Se = [],
          Ze = [],
          Ke = [];
        return ee = class extends Qe {
          constructor() {
            super(...arguments), this.buttons = (0, qe.l)(this, xe, [0, 1, 2]), this.angularSensibilityX = ((0, qe.l)(this, Re), (0, qe.l)(this, Le, 1e3)), this.angularSensibilityY = ((0, qe.l)(this, me), (0, qe.l)(this, he, 1e3)), this.pinchPrecision = ((0, qe.l)(this, ue), (0, qe.l)(this, He, 12)), this.pinchDeltaPercentage = ((0, qe.l)(this, Xe), (0, qe.l)(this, de, 0)), this.useNaturalPinchZoom = ((0, qe.l)(this, Ve), (0, qe.l)(this, Fe, !1)), this.panningSensibility = ((0, qe.l)(this, Se), (0, qe.l)(this, Ze, 1e3)), this.pinchInwards = ((0, qe.l)(this, Ke), !0), this._activeEntry = null, this._pointerLockConditions = {
              button: 0,
              modifiers: {}
            }, this._pointerModifiers = {
              ctrl: !1,
              alt: !1,
              shift: !1
            }, this._pointerConditions = {
              modifiers: this._pointerModifiers
            }
          }
          getClassName() {
            return "ArcRotateCameraPointersInput"
          }
          _computeMultiTouchPanning(ee, Pe) {
            if (ee && Pe) {
              const Ne = Pe.x - ee.x,
                Me = Pe.y - ee.y,
                qe = this.camera.movement.input.getEntry("pointer", "pan"),
                ye = qe?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
              0 !== ye && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -Ne * ye, this.camera.movement.panAccumulatedPixels.y += Me * ye)
            }
          }
          _computePinchZoom(Pe, Ne) {
            const Me = this.camera.radius || ee.MinimumRadiusForPinch;
            if (this.useNaturalPinchZoom) this.camera.radius = Me * Math.sqrt(Pe) / Math.sqrt(Ne);
            else if (this.pinchDeltaPercentage) {
              const ee = .001 * (Ne - Pe) * Me * this.pinchDeltaPercentage;
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += ee
            } else {
              const ee = (Ne - Pe) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
              this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += ee
            }
          }
          onTouch(ee, Pe, Ne) {
            const Me = this._activeEntry ?? (this.camera.IH().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
            if (Me)
              if ("pan" === Me.interaction) {
                const ee = Me.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
                0 !== ee && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -Pe * ee, this.camera.movement.panAccumulatedPixels.y += Ne * ee)
              } else if ("rotate" === Me.interaction) {
              const ee = Me.lT ?? Me.sensitivity ?? 1 / this.angularSensibilityX,
                qe = Me.jT ?? Me.sensitivity ?? 1 / this.angularSensibilityY;
              this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -Pe * ee, this.camera.movement.rotationAccumulatedPixels.y += -Ne * qe
            }
          }
          onDoubleTap() {
            this.camera.useInputToRestoreState && this.camera.restoreState()
          }
          onMultiTouch(ee, Pe, Ne, Me, qe, ye) {
            this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(Me) - Math.sqrt(Ne)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(ee, Pe, Ne, Me, qe, ye)
          }
          onButtonDown(ee) {
            this._pointerConditions.button = ee.button, this._pointerModifiers.ctrl = ee.ctrlKey, this._pointerModifiers.alt = ee.altKey, this._pointerModifiers.shift = ee.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions), super.onButtonDown(ee)
          }
          onButtonUp(ee) {
            this._activeEntry = null, super.onButtonUp(ee)
          }
          onLostFocus() {
            this._activeEntry = null, super.onLostFocus()
          }
        }, (() => {
          const je = "function" === typeof Symbol && Symbol.metadata ? Object.create(Qe[Symbol.metadata] ?? null) : void 0;
          Pe = [(0, ye.K)()], Ne = [(0, ye.K)()], Me = [(0, ye.K)()], Ye = [(0, ye.K)()], te = [(0, ye.K)()], le = [(0, ye.K)()], se = [(0, ye.K)()], (0, qe.j)(null, null, Pe, {
            kind: "field",
            name: "buttons",
            static: !1,
            private: !1,
            access: {
              has: ee => "buttons" in ee,
              get: ee => ee.buttons,
              set: (ee, Pe) => {
                ee.buttons = Pe
              }
            },
            metadata: je
          }, xe, Re), (0, qe.j)(null, null, Ne, {
            kind: "field",
            name: "angularSensibilityX",
            static: !1,
            private: !1,
            access: {
              has: ee => "angularSensibilityX" in ee,
              get: ee => ee.angularSensibilityX,
              set: (ee, Pe) => {
                ee.angularSensibilityX = Pe
              }
            },
            metadata: je
          }, Le, me), (0, qe.j)(null, null, Me, {
            kind: "field",
            name: "angularSensibilityY",
            static: !1,
            private: !1,
            access: {
              has: ee => "angularSensibilityY" in ee,
              get: ee => ee.angularSensibilityY,
              set: (ee, Pe) => {
                ee.angularSensibilityY = Pe
              }
            },
            metadata: je
          }, he, ue), (0, qe.j)(null, null, Ye, {
            kind: "field",
            name: "pinchPrecision",
            static: !1,
            private: !1,
            access: {
              has: ee => "pinchPrecision" in ee,
              get: ee => ee.pinchPrecision,
              set: (ee, Pe) => {
                ee.pinchPrecision = Pe
              }
            },
            metadata: je
          }, He, Xe), (0, qe.j)(null, null, te, {
            kind: "field",
            name: "pinchDeltaPercentage",
            static: !1,
            private: !1,
            access: {
              has: ee => "pinchDeltaPercentage" in ee,
              get: ee => ee.pinchDeltaPercentage,
              set: (ee, Pe) => {
                ee.pinchDeltaPercentage = Pe
              }
            },
            metadata: je
          }, de, Ve), (0, qe.j)(null, null, le, {
            kind: "field",
            name: "useNaturalPinchZoom",
            static: !1,
            private: !1,
            access: {
              has: ee => "useNaturalPinchZoom" in ee,
              get: ee => ee.useNaturalPinchZoom,
              set: (ee, Pe) => {
                ee.useNaturalPinchZoom = Pe
              }
            },
            metadata: je
          }, Fe, Se), (0, qe.j)(null, null, se, {
            kind: "field",
            name: "panningSensibility",
            static: !1,
            private: !1,
            access: {
              has: ee => "panningSensibility" in ee,
              get: ee => ee.panningSensibility,
              set: (ee, Pe) => {
                ee.panningSensibility = Pe
              }
            },
            metadata: je
          }, Ze, Ke), je && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: je
          })
        })(), ee.MinimumRadiusForPinch = .001, ee
      })();
    Fe.e.ArcRotateCameraPointersInput = Ke;
    var ze = Ne(43327);
    let We = (() => {
      var ee;
      let Pe, Ne, Me, Ye, le, se, Qe, xe, Re, Le, me, he = [],
        ue = [],
        He = [],
        Xe = [],
        de = [],
        Ve = [],
        Fe = [],
        Ze = [],
        je = [],
        Ke = [],
        We = [],
        ke = [],
        De = [],
        Je = [],
        ve = [],
        pe = [],
        Ae = [],
        ne = [],
        Ue = [],
        we = [],
        Ee = [];
      return ee = class {
        constructor() {
          this.camera = (0, qe.l)(this, he), this.keysUp = (0, qe.l)(this, ue, [38]), this.keysDown = ((0, qe.l)(this, He), (0, qe.l)(this, Xe, [40])), this.keysLeft = ((0, qe.l)(this, de), (0, qe.l)(this, Ve, [37])), this.keysRight = ((0, qe.l)(this, Fe), (0, qe.l)(this, Ze, [39])), this.keysReset = ((0, qe.l)(this, je), (0, qe.l)(this, Ke, [220])), this.keysZoomIn = ((0, qe.l)(this, We), (0, qe.l)(this, ke, [187, 107])), this.keysZoomOut = ((0, qe.l)(this, De), (0, qe.l)(this, Je, [189, 109])), this.panningSensibility = ((0, qe.l)(this, ve), (0, qe.l)(this, pe, 50)), this.zoomingSensibility = ((0, qe.l)(this, Ae), (0, qe.l)(this, ne, 25)), this.angularSpeed = ((0, qe.l)(this, Ue), (0, qe.l)(this, we, .01)), this._useAltToZoom = ((0, qe.l)(this, Ee), !0), this._keys = new Array, this._keyboardModifiers = {
            ctrl: !1,
            alt: !1
          }, this._keyboardConditions = {
            modifiers: this._keyboardModifiers
          }, this._rotateDirection = new te.o, this._panDirection = new te.o
        }
        get useAltToZoom() {
          return this._useAltToZoom
        }
        set useAltToZoom(ee) {
          this._useAltToZoom = ee, this._applyUseAltToZoomToInputMap()
        }
        _applyUseAltToZoomToInputMap() {
          if (!this.camera?.movement) return;
          const ee = this.camera.movement.input,
            Pe = ee.getEntry("keyboard", "zoom", {
              modifiers: {
                alt: !0
              }
            });
          !this._useAltToZoom && Pe ? ee.inputMap.splice(ee.inputMap.indexOf(Pe), 1) : this._useAltToZoom && !Pe && ee.addEntry({
            source: "keyboard",
            modifiers: {
              alt: !0
            },
            interaction: "zoom"
          })
        }
        attachControl(ee) {
          ee = Se.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.W4(), this._engine = this._scene.IH(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
            this._keys.length = 0
          })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Pe => {
            const Ne = Pe.event;
            if (!Ne.metaKey)
              if (Pe.type === ze.b.KEYDOWN) {
                if (this._ctrlPressed = Ne.ctrlKey, this._altPressed = Ne.altKey, -1 !== this.keysUp.indexOf(Ne.keyCode) || -1 !== this.keysDown.indexOf(Ne.keyCode) || -1 !== this.keysLeft.indexOf(Ne.keyCode) || -1 !== this.keysRight.indexOf(Ne.keyCode) || -1 !== this.keysReset.indexOf(Ne.keyCode) || -1 !== this.keysZoomIn.indexOf(Ne.keyCode) || -1 !== this.keysZoomOut.indexOf(Ne.keyCode)) {
                  -1 === this._keys.indexOf(Ne.keyCode) && this._keys.push(Ne.keyCode), Ne.preventDefault && (ee || Ne.preventDefault())
                }
              } else if (-1 !== this.keysUp.indexOf(Ne.keyCode) || -1 !== this.keysDown.indexOf(Ne.keyCode) || -1 !== this.keysLeft.indexOf(Ne.keyCode) || -1 !== this.keysRight.indexOf(Ne.keyCode) || -1 !== this.keysReset.indexOf(Ne.keyCode) || -1 !== this.keysZoomIn.indexOf(Ne.keyCode) || -1 !== this.keysZoomOut.indexOf(Ne.keyCode)) {
              const Pe = this._keys.indexOf(Ne.keyCode);
              Pe >= 0 && this._keys.splice(Pe, 1), Ne.preventDefault && (ee || Ne.preventDefault())
            }
          })))
        }
        detachControl() {
          this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserver = null), this._keys.length = 0
        }
        checkInputs() {
          if (this._onKeyboardObserver) {
            const ee = this.camera,
              Pe = ee.movement.input;
            this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
            const Ne = this._rotateDirection.set(0, 0),
              Me = this._panDirection.set(0, 0);
            let qe = 0,
              ye = 0;
            for (let Ye = 0; Ye < this._keys.length; Ye++) {
              const te = this._keys[Ye];
              if (this._keyboardConditions.key = te, -1 === this.keysReset.indexOf(te)) {
                const ee = Pe.resolveInteraction("keyboard", this._keyboardConditions);
                if (ee)
                  if ("pan" === ee.interaction) ye = Math.max(ye, ee.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(te) ? Me.x -= 1 : -1 !== this.keysRight.indexOf(te) ? Me.x += 1 : -1 !== this.keysUp.indexOf(te) ? Me.y += 1 : -1 !== this.keysDown.indexOf(te) && (Me.y -= 1);
                  else if ("zoom" === ee.interaction) {
                  const Ne = ee.sensitivity ?? 1 / this.zoomingSensibility; - 1 !== this.keysUp.indexOf(te) || -1 !== this.keysZoomIn.indexOf(te) ? Pe.handlers.zoom(Ne) : -1 === this.keysDown.indexOf(te) && -1 === this.keysZoomOut.indexOf(te) || Pe.handlers.zoom(-Ne)
                } else "rotate" === ee.interaction && (qe = Math.max(qe, ee.sensitivity ?? this.angularSpeed), -1 !== this.keysLeft.indexOf(te) ? Ne.x -= 1 : -1 !== this.keysRight.indexOf(te) ? Ne.x += 1 : -1 !== this.keysUp.indexOf(te) ? Ne.y -= 1 : -1 !== this.keysDown.indexOf(te) && (Ne.y += 1))
              } - 1 !== this.keysReset.indexOf(te) && ee.useInputToRestoreState && ee.restoreState()
            }
            0 === Ne.x && 0 === Ne.y || (Ne.normalize().scaleInPlace(qe), Pe.handlers.rotate(Ne.x, Ne.y)), 0 === Me.x && 0 === Me.y || (Me.normalize().scaleInPlace(ye), Pe.handlers.pan(Me.x, Me.y))
          }
        }
        getClassName() {
          return "ArcRotateCameraKeyboardMoveInput"
        }
        getSimpleName() {
          return "keyboard"
        }
      }, (() => {
        const te = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Pe = [(0, ye.K)()], Ne = [(0, ye.K)()], Me = [(0, ye.K)()], Ye = [(0, ye.K)()], le = [(0, ye.K)()], se = [(0, ye.K)()], Qe = [(0, ye.K)()], xe = [(0, ye.K)()], Re = [(0, ye.K)()], Le = [(0, ye.K)()], me = [(0, ye.K)()], (0, qe.j)(ee, null, me, {
          kind: "getter",
          name: "useAltToZoom",
          static: !1,
          private: !1,
          access: {
            has: ee => "useAltToZoom" in ee,
            get: ee => ee.useAltToZoom
          },
          metadata: te
        }, null, he), (0, qe.j)(null, null, Pe, {
          kind: "field",
          name: "keysUp",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysUp" in ee,
            get: ee => ee.keysUp,
            set: (ee, Pe) => {
              ee.keysUp = Pe
            }
          },
          metadata: te
        }, ue, He), (0, qe.j)(null, null, Ne, {
          kind: "field",
          name: "keysDown",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysDown" in ee,
            get: ee => ee.keysDown,
            set: (ee, Pe) => {
              ee.keysDown = Pe
            }
          },
          metadata: te
        }, Xe, de), (0, qe.j)(null, null, Me, {
          kind: "field",
          name: "keysLeft",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysLeft" in ee,
            get: ee => ee.keysLeft,
            set: (ee, Pe) => {
              ee.keysLeft = Pe
            }
          },
          metadata: te
        }, Ve, Fe), (0, qe.j)(null, null, Ye, {
          kind: "field",
          name: "keysRight",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysRight" in ee,
            get: ee => ee.keysRight,
            set: (ee, Pe) => {
              ee.keysRight = Pe
            }
          },
          metadata: te
        }, Ze, je), (0, qe.j)(null, null, le, {
          kind: "field",
          name: "keysReset",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysReset" in ee,
            get: ee => ee.keysReset,
            set: (ee, Pe) => {
              ee.keysReset = Pe
            }
          },
          metadata: te
        }, Ke, We), (0, qe.j)(null, null, se, {
          kind: "field",
          name: "keysZoomIn",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysZoomIn" in ee,
            get: ee => ee.keysZoomIn,
            set: (ee, Pe) => {
              ee.keysZoomIn = Pe
            }
          },
          metadata: te
        }, ke, De), (0, qe.j)(null, null, Qe, {
          kind: "field",
          name: "keysZoomOut",
          static: !1,
          private: !1,
          access: {
            has: ee => "keysZoomOut" in ee,
            get: ee => ee.keysZoomOut,
            set: (ee, Pe) => {
              ee.keysZoomOut = Pe
            }
          },
          metadata: te
        }, Je, ve), (0, qe.j)(null, null, xe, {
          kind: "field",
          name: "panningSensibility",
          static: !1,
          private: !1,
          access: {
            has: ee => "panningSensibility" in ee,
            get: ee => ee.panningSensibility,
            set: (ee, Pe) => {
              ee.panningSensibility = Pe
            }
          },
          metadata: te
        }, pe, Ae), (0, qe.j)(null, null, Re, {
          kind: "field",
          name: "zoomingSensibility",
          static: !1,
          private: !1,
          access: {
            has: ee => "zoomingSensibility" in ee,
            get: ee => ee.zoomingSensibility,
            set: (ee, Pe) => {
              ee.zoomingSensibility = Pe
            }
          },
          metadata: te
        }, ne, Ue), (0, qe.j)(null, null, Le, {
          kind: "field",
          name: "angularSpeed",
          static: !1,
          private: !1,
          access: {
            has: ee => "angularSpeed" in ee,
            get: ee => ee.angularSpeed,
            set: (ee, Pe) => {
              ee.angularSpeed = Pe
            }
          },
          metadata: te
        }, we, Ee), te && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: te
        })
      })(), ee
    })();
    Fe.e.ArcRotateCameraKeyboardMoveInput = We;
    var ke = Ne(43347),
      De = Ne(43332);
    let Je = (() => {
      var ee;
      let Pe, Ne, Me, Ye = [],
        se = [],
        Qe = [],
        Re = [],
        me = [],
        he = [];
      return ee = class {
        constructor() {
          this.wheelPrecision = (0, qe.l)(this, Ye, 3), this.zoomToMouseLocation = ((0, qe.l)(this, se), (0, qe.l)(this, Qe, !1)), this.wheelDeltaPercentage = ((0, qe.l)(this, Re), (0, qe.l)(this, me, 0)), this.customComputeDeltaFromMouseWheel = ((0, qe.l)(this, he), null), this._viewOffset = new te.q(0, 0, 0), this._globalOffset = new te.q(0, 0, 0), this._inertialPanning = te.q.Zero(), this._zoomToMouseRadiusOffset = 0
        }
        _computeDeltaFromMouseWheelLegacyEvent(ee, Pe) {
          let Ne;
          const Me = .01 * ee * this.wheelDeltaPercentage * Pe;
          return Ne = ee > 0 ? Me / (1 + this.wheelDeltaPercentage) : Me * (1 + this.wheelDeltaPercentage), Ne
        }
        attachControl(ee) {
          ee = Se.f.BackCompatCameraNoPreventDefault(arguments), this._wheel = Pe => {
            if (Pe.type !== xe.c.POINTERWHEEL) return;
            const Ne = Pe.event;
            let Me;
            const qe = Ne.deltaMode === De.b.DOM_DELTA_LINE ? 40 : 1,
              ye = -Ne.deltaY * qe;
            if (this.customComputeDeltaFromMouseWheel) Me = this.customComputeDeltaFromMouseWheel(ye, this, Ne);
            else if (this.wheelDeltaPercentage) {
              if (Me = this._computeDeltaFromMouseWheelLegacyEvent(ye, this.camera.radius), Me > 0) {
                const ee = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
                let Pe = this.camera.radius,
                  Ne = ee + Me;
                for (let Me = 0; Me < 20 && !(Pe <= Ne) && !(Math.abs(Ne * this.camera.inertia) < .001); Me++) Pe -= Ne, Ne *= this.camera.inertia;
                Pe = (0, le.d)(Pe, 0, Number.MAX_VALUE), Me = this._computeDeltaFromMouseWheelLegacyEvent(ye, Pe)
              }
            } else {
              const ee = this.camera.movement.input.getEntry("wheel", "zoom");
              Me = ye * (ee?.sensitivity ?? 1 / (40 * this.wheelPrecision))
            }
            Me && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(Me)) : this.camera.movement.zoomAccumulatedPixels += Me), Ne.preventDefault && (ee || Ne.preventDefault())
          }, this._observer = this.camera.W4()._inputManager._addCameraPointerObserver(this._wheel, xe.c.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.pC(0)
        }
        detachControl() {
          this._observer && (this.camera.W4()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
        }
        checkInputs() {
          if (!this.zoomToMouseLocation) return;
          const ee = this.camera;
          if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(ee.inertialAlphaOffset) + Math.abs(ee.inertialBetaOffset) + Math.abs(ee.inertialRadiusOffset)) {
            this._updateHitPlane(), ee.target.addInPlace(this._inertialPanning), ee.radius -= this._zoomToMouseRadiusOffset;
            const Pe = ee.movement.getFrameIndependentDecay(ee.inertia);
            this._inertialPanning.scaleInPlace(Pe), this._zoomToMouseRadiusOffset *= Pe, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < Le.d && (this._zoomToMouseRadiusOffset = 0)
          }
        }
        getClassName() {
          return "ArcRotateCameraMouseWheelInput"
        }
        getSimpleName() {
          return "mousewheel"
        }
        _updateHitPlane() {
          const ee = this.camera,
            Pe = ee.target.subtract(ee.position);
          this._hitPlane = ke.c.FromPositionAndNormal(ee.target, Pe)
        }
        _getPosition() {
          const ee = this.camera,
            Pe = ee.W4(),
            Ne = Pe.createPickingRay(Pe.pointerX, Pe.pointerY, te.c.Identity(), ee, !1);
          0 === ee.targetScreenOffset.x && 0 === ee.targetScreenOffset.y || (this._viewOffset.set(ee.targetScreenOffset.x, ee.targetScreenOffset.y, 0), ee.getViewMatrix().invertToRef(ee._cameraTransformMatrix), this._globalOffset = te.q.TransformNormal(this._viewOffset, ee._cameraTransformMatrix), Ne.origin.addInPlace(this._globalOffset));
          let Me = 0;
          return this._hitPlane && (Me = Ne.intersectsPlane(this._hitPlane) ?? 0), Ne.origin.addInPlace(Ne.direction.scaleInPlace(Me))
        }
        _zoomToMouse(ee) {
          const Pe = this.camera,
            Ne = 1 - Pe.inertia,
            Me = Pe.movement.getFrameIndependentInputScale(Pe.inertia);
          if (Pe.lowerRadiusLimit) {
            const qe = Pe.lowerRadiusLimit ?? 0;
            Pe.radius - (this._zoomToMouseRadiusOffset + ee * Me) / Ne < qe && (ee = ((Pe.radius - qe) * Ne - this._zoomToMouseRadiusOffset) / Me)
          }
          if (Pe.upperRadiusLimit) {
            const qe = Pe.upperRadiusLimit ?? 0;
            Pe.radius - (this._zoomToMouseRadiusOffset + ee * Me) / Ne > qe && (ee = ((Pe.radius - qe) * Ne - this._zoomToMouseRadiusOffset) / Me)
          }
          const qe = ee / Ne / Pe.radius,
            ye = this._getPosition(),
            Ye = te.k.Cz[6];
          ye.subtractToRef(Pe.target, Ye), Ye.scaleInPlace(qe), Ye.scaleInPlace(Ne), Ye.scaleInPlace(Me), this._inertialPanning.addInPlace(Ye), this._zoomToMouseRadiusOffset += ee * Me
        }
        _zeroIfClose(ee) {
          Math.abs(ee.x) < Le.d && (ee.x = 0), Math.abs(ee.y) < Le.d && (ee.y = 0), Math.abs(ee.z) < Le.d && (ee.z = 0)
        }
      }, (() => {
        const te = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Pe = [(0, ye.K)()], Ne = [(0, ye.K)()], Me = [(0, ye.K)()], (0, qe.j)(null, null, Pe, {
          kind: "field",
          name: "wheelPrecision",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelPrecision" in ee,
            get: ee => ee.wheelPrecision,
            set: (ee, Pe) => {
              ee.wheelPrecision = Pe
            }
          },
          metadata: te
        }, Ye, se), (0, qe.j)(null, null, Ne, {
          kind: "field",
          name: "zoomToMouseLocation",
          static: !1,
          private: !1,
          access: {
            has: ee => "zoomToMouseLocation" in ee,
            get: ee => ee.zoomToMouseLocation,
            set: (ee, Pe) => {
              ee.zoomToMouseLocation = Pe
            }
          },
          metadata: te
        }, Qe, Re), (0, qe.j)(null, null, Me, {
          kind: "field",
          name: "wheelDeltaPercentage",
          static: !1,
          private: !1,
          access: {
            has: ee => "wheelDeltaPercentage" in ee,
            get: ee => ee.wheelDeltaPercentage,
            set: (ee, Pe) => {
              ee.wheelDeltaPercentage = Pe
            }
          },
          metadata: te
        }, me, he), te && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: te
        })
      })(), ee
    })();
    Fe.e.ArcRotateCameraMouseWheelInput = Je;
    var ve, pe, Ae = Ne(43e3);
    class ne extends Fe.h {
      constructor(ee) {
        super(ee)
      }
      addMouseWheel() {
        return this.add(new Je), this
      }
      addPointers() {
        return this.add(new Ke), this
      }
      addKeyboard() {
        return this.add(new We), this
      }
    }(ve = ne.prototype).addVRDeviceOrientation ?? (ve.addVRDeviceOrientation = (0, Ae.k)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (pe = ne.prototype).addGamepad ?? (pe.addGamepad = (0, Ae.k)("ArcRotateCameraInputsManager", "addGamepad"));
    var Ue = Ne(43137),
      we = Ne(43391),
      Ee = Ne(43395);
    class Te extends we.c {
      constructor(ee, Pe, Ne) {
        super(ee, Pe, Ne), this.input = new Ee.e({
          pan: (ee, Pe) => {
            this.panAccumulatedPixels.x += ee, this.panAccumulatedPixels.y += Pe
          },
          rotate: (ee, Pe) => {
            this.rotationAccumulatedPixels.x += ee, this.rotationAccumulatedPixels.y += Pe
          },
          zoom: ee => {
            this.zoomAccumulatedPixels += ee
          }
        }, (() => this._createDefaultInputMap()))
      }
      _createDefaultInputMap() {
        return [{
          source: "pointer",
          button: 0,
          modifiers: {
            ctrl: !0
          },
          interaction: "pan"
        }, {
          source: "pointer",
          button: 0,
          interaction: "rotate"
        }, {
          source: "pointer",
          button: 2,
          interaction: "pan"
        }, {
          source: "wheel",
          interaction: "zoom"
        }, {
          source: "keyboard",
          key: [187, 107, 189, 109],
          interaction: "zoom"
        }, {
          source: "keyboard",
          modifiers: {
            ctrl: !0
          },
          interaction: "pan"
        }, {
          source: "keyboard",
          modifiers: {
            alt: !0
          },
          interaction: "zoom"
        }, {
          source: "keyboard",
          interaction: "rotate"
        }]
      }
    }

    function oe(ee, Pe) {
      return isNaN(ee) ? Pe : ee
    }
    let ge = (() => {
        var ee;
        let Pe, Ne, Me, se, xe, Re, he, ue, Fe, Ze, je, Ke, ze, We, ke, De, Je, ve, pe, Ae, Ue, we, Ee, ge, Ge, re, Be, Ce, fe = Ve.e,
          Ie = [],
          ie = [],
          Oe = [],
          ce = [],
          ae = [],
          be = [],
          eP = [],
          PP = [],
          NP = [],
          MP = [],
          qP = [],
          yP = [],
          YP = [],
          tP = [],
          lP = [],
          sP = [],
          QP = [],
          xP = [],
          RP = [],
          LP = [],
          mP = [],
          hP = [],
          uP = [],
          HP = [],
          XP = [],
          dP = [],
          VP = [],
          FP = [],
          SP = [],
          ZP = [],
          jP = [],
          KP = [],
          zP = [],
          WP = [],
          kP = [],
          DP = [],
          JP = [],
          vP = [],
          pP = [],
          AP = [],
          nP = [],
          UP = [],
          wP = [],
          EP = [],
          TP = [],
          oP = [],
          gP = [];
        return ee = class extends fe {
          get target() {
            return this.lR
          }
          set target(ee) {
            this.setTarget(ee)
          }
          get targetHost() {
            return this._targetHost
          }
          set targetHost(ee) {
            ee && this.setTarget(ee)
          }
          getTarget() {
            return this.target
          }
          get position() {
            return this._position
          }
          set position(ee) {
            this.setPosition(ee)
          }
          set upVector(ee) {
            this._upToYMatrix || (this._yToUpMatrix = new te.c, this._upToYMatrix = new te.c, this._upVector = te.q.Zero()), ee.normalize(), this._upVector.hC(ee), this.setMatUp()
          }
          get upVector() {
            return this._upVector
          }
          setMatUp() {
            te.c.RotationAlignToRef(te.q.UpReadOnly, this._upVector, this._yToUpMatrix), te.c.RotationAlignToRef(this._upVector, te.q.UpReadOnly, this._upToYMatrix)
          }
          get inertialAlphaOffset() {
            if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
            const ee = this.movement.rotationDeltaCurrentFrame.x;
            return Math.abs(ee) < this._rotationEpsilon ? 0 : ee
          }
          set inertialAlphaOffset(ee) {
            this._inertialAlphaOffset = ee, 0 === ee && this.movement.resetRotationVelocity()
          }
          get inertialBetaOffset() {
            if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
            if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
            const ee = this.movement.rotationDeltaCurrentFrame.y;
            return Math.abs(ee) < this._rotationEpsilon ? 0 : ee
          }
          set inertialBetaOffset(ee) {
            this._inertialBetaOffset = ee, 0 === ee && this.movement.resetRotationVelocity()
          }
          get inertialRadiusOffset() {
            if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
            if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
            const ee = this.movement.zoomDeltaCurrentFrame;
            return Math.abs(ee) < this._rotationEpsilon ? 0 : ee
          }
          set inertialRadiusOffset(ee) {
            this._inertialRadiusOffset = ee, 0 === ee && this.movement.resetZoomVelocity()
          }
          get panningInertia() {
            return this._panningInertia
          }
          set panningInertia(ee) {
            this._panningInertia = ee, this.movement && (this.movement.panInertia = ee)
          }
          get inertia() {
            return this._inertia
          }
          set inertia(ee) {
            this._inertia = ee, this.movement && (this.movement.rotationInertia = ee, this.movement.zoomInertia = ee)
          }
          get angularSensibilityX() {
            const ee = this.inputs.attached.pointers;
            return ee ? ee.angularSensibilityX : 0
          }
          set angularSensibilityX(ee) {
            const Pe = this.inputs.attached.pointers;
            Pe && (Pe.angularSensibilityX = ee)
          }
          get angularSensibilityY() {
            const ee = this.inputs.attached.pointers;
            return ee ? ee.angularSensibilityY : 0
          }
          set angularSensibilityY(ee) {
            const Pe = this.inputs.attached.pointers;
            Pe && (Pe.angularSensibilityY = ee)
          }
          get pinchPrecision() {
            const ee = this.inputs.attached.pointers;
            return ee ? ee.pinchPrecision : 0
          }
          set pinchPrecision(ee) {
            const Pe = this.inputs.attached.pointers;
            Pe && (Pe.pinchPrecision = ee)
          }
          get pinchDeltaPercentage() {
            const ee = this.inputs.attached.pointers;
            return ee ? ee.pinchDeltaPercentage : 0
          }
          set pinchDeltaPercentage(ee) {
            const Pe = this.inputs.attached.pointers;
            Pe && (Pe.pinchDeltaPercentage = ee)
          }
          get useNaturalPinchZoom() {
            const ee = this.inputs.attached.pointers;
            return !!ee && ee.useNaturalPinchZoom
          }
          set useNaturalPinchZoom(ee) {
            const Pe = this.inputs.attached.pointers;
            Pe && (Pe.useNaturalPinchZoom = ee)
          }
          get panningSensibility() {
            const ee = this.inputs.attached.pointers;
            return ee ? ee.panningSensibility : 0
          }
          set panningSensibility(ee) {
            const Pe = this.inputs.attached.pointers;
            Pe && (Pe.panningSensibility = ee)
          }
          get keysUp() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysUp : []
          }
          set keysUp(ee) {
            const Pe = this.inputs.attached.keyboard;
            Pe && (Pe.keysUp = ee)
          }
          get keysDown() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysDown : []
          }
          set keysDown(ee) {
            const Pe = this.inputs.attached.keyboard;
            Pe && (Pe.keysDown = ee)
          }
          get keysLeft() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysLeft : []
          }
          set keysLeft(ee) {
            const Pe = this.inputs.attached.keyboard;
            Pe && (Pe.keysLeft = ee)
          }
          get keysRight() {
            const ee = this.inputs.attached.keyboard;
            return ee ? ee.keysRight : []
          }
          set keysRight(ee) {
            const Pe = this.inputs.attached.keyboard;
            Pe && (Pe.keysRight = ee)
          }
          get wheelPrecision() {
            const ee = this.inputs.attached.mousewheel;
            return ee ? ee.wheelPrecision : 0
          }
          set wheelPrecision(ee) {
            const Pe = this.inputs.attached.mousewheel;
            Pe && (Pe.wheelPrecision = ee)
          }
          get zoomToMouseLocation() {
            const ee = this.inputs.attached.mousewheel;
            return !!ee && ee.zoomToMouseLocation
          }
          set zoomToMouseLocation(ee) {
            const Pe = this.inputs.attached.mousewheel;
            Pe && (Pe.zoomToMouseLocation = ee)
          }
          get wheelDeltaPercentage() {
            const ee = this.inputs.attached.mousewheel;
            return ee ? ee.wheelDeltaPercentage : 0
          }
          set wheelDeltaPercentage(ee) {
            const Pe = this.inputs.attached.mousewheel;
            Pe && (Pe.wheelDeltaPercentage = ee)
          }
          get _useCtrlForPanning() {
            return this._useCtrlForPanningInternal
          }
          set _useCtrlForPanning(ee) {
            this._useCtrlForPanningInternal = ee;
            const Pe = this.movement.input,
              Ne = Pe.getEntry("keyboard", "pan", {
                modifiers: {
                  ctrl: !0
                }
              });
            !ee && Ne ? Pe.inputMap.splice(Pe.inputMap.indexOf(Ne), 1) : ee && !Ne && Pe.addEntry({
              source: "keyboard",
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            });
            const Me = Pe.getEntry("pointer", "pan", {
              modifiers: {
                ctrl: !0
              }
            });
            !ee && Me ? Pe.inputMap.splice(Pe.inputMap.indexOf(Me), 1) : ee && !Me && Pe.addEntry({
              source: "pointer",
              button: 0,
              modifiers: {
                ctrl: !0
              },
              interaction: "pan"
            })
          }
          get _panningMouseButton() {
            return this._panningMouseButtonInternal
          }
          set _panningMouseButton(ee) {
            this._panningMouseButtonInternal = ee;
            const Pe = this.movement.input.getEntry("pointer", "pan", {
              modifiers: {}
            });
            Pe && (Pe.button = ee)
          }
          get isInterpolating() {
            return this._isInterpolating
          }
          get bouncingBehavior() {
            return this._bouncingBehavior
          }
          get useBouncingBehavior() {
            return null != this._bouncingBehavior
          }
          set useBouncingBehavior(ee) {
            ee !== this.useBouncingBehavior && (ee ? (this._bouncingBehavior = new He, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
          }
          get framingBehavior() {
            return this._framingBehavior
          }
          get useFramingBehavior() {
            return null != this._framingBehavior
          }
          set useFramingBehavior(ee) {
            ee !== this.useFramingBehavior && (ee ? (this._framingBehavior = new Xe, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
          }
          get autoRotationBehavior() {
            return this._autoRotationBehavior
          }
          get useAutoRotationBehavior() {
            return null != this._autoRotationBehavior
          }
          set useAutoRotationBehavior(ee) {
            ee !== this.useAutoRotationBehavior && (ee ? (this._autoRotationBehavior = new me, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
          }
          constructor(ee, Pe, Ne, Me, ye, le) {
            var se;
            let Qe = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
            super(ee, te.q.Zero(), le, Qe), se = this, this.alpha = ((0, qe.l)(this, Ie), (0, qe.l)(this, ie, void 0)), this.beta = ((0, qe.l)(this, Oe), (0, qe.l)(this, ce, void 0)), this.radius = ((0, qe.l)(this, ae), (0, qe.l)(this, be, void 0)), this.overrideCloneAlphaBetaRadius = ((0, qe.l)(this, eP), (0, qe.l)(this, PP, void 0)), this.lR = ((0, qe.l)(this, NP), (0, qe.l)(this, MP, void 0)), this._targetHost = ((0, qe.l)(this, qP), (0, qe.l)(this, yP, void 0)), this._upToYMatrix = (0, qe.l)(this, YP), this._inertialAlphaOffset = 0, this._inertialBetaOffset = 0, this._inertialRadiusOffset = 0, this.lowerAlphaLimit = (0, qe.l)(this, tP, null), this.upperAlphaLimit = ((0, qe.l)(this, lP), (0, qe.l)(this, sP, null)), this.lowerBetaLimit = ((0, qe.l)(this, QP), (0, qe.l)(this, xP, .01)), this.upperBetaLimit = ((0, qe.l)(this, RP), (0, qe.l)(this, LP, Math.PI - .01)), this.lowerRadiusLimit = ((0, qe.l)(this, mP), (0, qe.l)(this, hP, null)), this.upperRadiusLimit = ((0, qe.l)(this, uP), (0, qe.l)(this, HP, null)), this.lowerTargetYLimit = ((0, qe.l)(this, XP), (0, qe.l)(this, dP, -1 / 0)), this.inertialPanningX = ((0, qe.l)(this, VP), (0, qe.l)(this, FP, 0)), this.inertialPanningY = ((0, qe.l)(this, SP), (0, qe.l)(this, ZP, 0)), this.pinchToPanMaxDistance = ((0, qe.l)(this, jP), (0, qe.l)(this, KP, 20)), this.panningDistanceLimit = ((0, qe.l)(this, zP), (0, qe.l)(this, WP, null)), this.panningOriginTarget = ((0, qe.l)(this, kP), (0, qe.l)(this, DP, te.q.Zero())), this._panningInertia = ((0, qe.l)(this, JP), .9), this._inertia = .9, this.zoomOnFactor = (0, qe.l)(this, vP, 1), this.targetScreenOffset = ((0, qe.l)(this, pP), (0, qe.l)(this, AP, te.o.Zero())), this.allowUpsideDown = ((0, qe.l)(this, nP), (0, qe.l)(this, UP, !0)), this.useInputToRestoreState = ((0, qe.l)(this, wP), (0, qe.l)(this, EP, !0)), this.restoreStateInterpolationFactor = ((0, qe.l)(this, TP), (0, qe.l)(this, oP, 0)), this._currentInterpolationFactor = ((0, qe.l)(this, gP), 0), this._viewMatrix = new te.c, this._useCtrlForPanningInternal = !0, this._panningMouseButtonInternal = 2, this.panningAxis = new te.q(1, 1, 0), this._transformedDirection = new te.q, this.mapPanning = !1, this._isInterpolating = !1, this.onMeshTargetChangedObservable = new Ye.b, this.checkCollisions = !1, this.collisionRadius = new te.q(.5, .5, .5), this._previousPosition = te.q.Zero(), this._collisionVelocity = te.q.Zero(), this._newPosition = te.q.Zero(), this._computationVector = te.q.Zero(), this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget = new te.q(NaN, NaN, NaN), this._goalTargetScreenOffset = new te.o(NaN, NaN), this._onCollisionPositionChange = function(ee, Pe) {
              let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
              Ne ? (se.setPosition(Pe), se.Dm && se.Dm(Ne)) : se._previousPosition.hC(se._position);
              const Me = Math.cos(se.alpha),
                qe = Math.sin(se.alpha),
                ye = Math.cos(se.beta);
              let Ye = Math.sin(se.beta);
              0 === Ye && (Ye = 1e-4);
              const te = se._getTargetPosition();
              se._computationVector.gNe(se.radius * Me * Ye, se.radius * ye, se.radius * qe * Ye), te.addToRef(se._computationVector, se._newPosition), se._position.hC(se._newPosition);
              let le = se.upVector;
              se.allowUpsideDown && se.beta < 0 && (le = le.clone(), le = le.GR()), se._computeViewMatrix(se._position, te, le), se._viewMatrix.addAtIndex(12, se.targetScreenOffset.x), se._viewMatrix.addAtIndex(13, se.targetScreenOffset.y), se._collisionTriggered = !1
            }, this.lR = te.q.Zero(), ye && this.setTarget(ye), this.alpha = Pe, this.beta = Ne, this.radius = Me, this.getViewMatrix(), this.inputs = new ne(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new Te(this.W4(), this._position), this.movement.rotationInertia = this._inertia, this.movement.zoomInertia = this._inertia, this.movement.panInertia = this._panningInertia
          }
          _initCache() {
            super._initCache(), this._cache.lR = new te.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = te.o.Zero()
          }
          _updateCache(ee) {
            ee || super._updateCache(), this._cache.lR.hC(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.hC(this.targetScreenOffset)
          }
          _getTargetPosition() {
            if (this._targetHost && this._targetHost.getAbsolutePosition) {
              const ee = this._targetHost.getAbsolutePosition();
              this._targetBoundingCenter ? ee.addToRef(this._targetBoundingCenter, this.lR) : this.lR.hC(ee)
            }
            const ee = this._getLockedTargetPosition();
            return ee || this.lR
          }
          storeState() {
            return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
          }
          _restoreStateValues() {
            return this.hasStateStored() && this.restoreStateInterpolationFactor > Le.d && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreStateInterpolationFactor), !0) : !!super._restoreStateValues() && (this.setTarget(this._storedTarget.clone()), this.alpha = this._storedAlpha, this.beta = this._storedBeta, this.radius = this._storedRadius, this.targetScreenOffset = this._storedTargetScreenOffset.clone(), this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, !0)
          }
          stopInterpolation() {
            this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
          }
          interpolateTo() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
              Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
              Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
              Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.target,
              qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.targetScreenOffset,
              ye = arguments.length > 5 ? arguments[5] : void 0;
            this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != ye ? this._currentInterpolationFactor = ye : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolationFactor = this.restoreStateInterpolationFactor : this._currentInterpolationFactor = .1, this._goalAlpha = oe(ee, this._goalAlpha), this._goalBeta = oe(Pe, this._goalBeta), this._goalRadius = oe(Ne, this._goalRadius), this._goalTarget.set(oe(Me.x, this._goalTarget.x), oe(Me.y, this._goalTarget.y), oe(Me.z, this._goalTarget.z)), this._goalTargetScreenOffset.set(oe(qe.x, this._goalTargetScreenOffset.x), oe(qe.y, this._goalTargetScreenOffset.y)), this._goalAlpha = (0, le.d)(this._goalAlpha, this.lowerAlphaLimit ?? -1 / 0, this.upperAlphaLimit ?? 1 / 0), this._goalBeta = (0, le.d)(this._goalBeta, this.lowerBetaLimit ?? -1 / 0, this.upperBetaLimit ?? 1 / 0), this._goalRadius = (0, le.d)(this._goalRadius, this.lowerRadiusLimit ?? -1 / 0, this.upperRadiusLimit ?? 1 / 0), this._goalTarget.y = (0, le.d)(this._goalTarget.y, this.lowerTargetYLimit ?? -1 / 0, 1 / 0), this._isInterpolating = !0
          }
          _isSynchronizedViewMatrix() {
            return !!super._isSynchronizedViewMatrix() && (this._cache.lR.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset))
          }
          attachControl(ee, Pe) {
            let Ne = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            const qe = arguments;
            Pe = Se.f.BackCompatCameraNoPreventDefault(qe), this._useCtrlForPanning = Ne, this._panningMouseButton = Me, "boolean" === typeof qe[0] && (qe.length > 1 && (this._useCtrlForPanning = qe[1]), qe.length > 2 && (this._panningMouseButton = qe[2])), this.inputs.attachElement(Pe), this._reset = () => {
              this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0
            }
          }
          detachControl() {
            this.inputs.detachElement(), this._reset && this._reset()
          }
          _applyRotationAndZoomDelta(ee, Pe, Ne) {
            const Me = this.invertRotation ? -1 : 1;
            let qe = ee * this._calculateHandednessMultiplier();
            this.beta < 0 && (qe *= -1), this.alpha += qe * Me, this.beta += Pe * Me, this.radius -= Ne
          }
          _applyPanDelta(ee, Pe) {
            const Ne = te.k.Cz[0].gNe(ee, Pe, Pe);
            if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), Ne.multiplyInPlace(this.panningAxis), te.q.TransformNormalToRef(Ne, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
              const ee = this.upVector,
                Pe = te.q.CrossToRef(this._transformedDirection, ee, this._transformedDirection);
              te.q.CrossToRef(ee, Pe, this._transformedDirection)
            } else this.panningAxis.y || (this._transformedDirection.y = 0);
            if (!this._targetHost)
              if (null !== this.panningDistanceLimit) {
                this._transformedDirection.addInPlace(this.lR);
                te.q.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.lR.hC(this._transformedDirection)
              } else {
                if (this.parent) {
                  const ee = te.k.Matrix[0];
                  this.parent.getWorldMatrix().getRotationMatrixToRef(ee), ee.transposeToRef(ee), te.q.TransformCoordinatesToRef(this._transformedDirection, ee, this._transformedDirection)
                }
                this.lR.addInPlace(this._transformedDirection)
              }
          }
          _checkInputs() {
            if (this._collisionTriggered) return;
            this.inputs.checkInputs();
            let ee = !1;
            this.movement.computeCurrentFrameDeltas();
            const Pe = this.movement.rotationDeltaCurrentFrame,
              Ne = this.movement.zoomDeltaCurrentFrame,
              Me = this.movement.panDeltaCurrentFrame;
            if (0 === Pe.x && 0 === Pe.y && 0 === Ne && 0 === Me.x && 0 === Me.y || (ee = !0, 0 === Pe.x && 0 === Pe.y && 0 === Ne || this._applyRotationAndZoomDelta(Pe.x, Pe.y, Ne), 0 === Me.x && 0 === Me.y || this._applyPanDelta(Me.x, Me.y)), 0 === this._inertialAlphaOffset && 0 === this._inertialBetaOffset && 0 === this._inertialRadiusOffset || (this._applyRotationAndZoomDelta(this._inertialAlphaOffset, this._inertialBetaOffset, this._inertialRadiusOffset), this._inertialAlphaOffset *= this.inertia, this._inertialBetaOffset *= this.inertia, this._inertialRadiusOffset *= this.inertia, Math.abs(this._inertialAlphaOffset) < this._rotationEpsilon && (this._inertialAlphaOffset = 0), Math.abs(this._inertialBetaOffset) < this._rotationEpsilon && (this._inertialBetaOffset = 0), Math.abs(this._inertialRadiusOffset) < this._rotationEpsilon && (this._inertialRadiusOffset = 0), ee = !0), 0 !== this.inertialPanningX || 0 !== this.inertialPanningY) {
              this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
              const Pe = this._panningEpsilon;
              Math.abs(this.inertialPanningX) < Pe && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < Pe && (this.inertialPanningY = 0), ee = !0
            }
            if (ee) this.stopInterpolation();
            else if (this._isInterpolating) {
              let ee = !1;
              const Pe = this._scene.IH().getDeltaTime() / 1e3,
                Ne = 1 - Math.pow(2, -Pe / this._currentInterpolationFactor),
                Me = oe(this._goalRadius, this.radius);
              if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
                const Pe = te.k.Cz[0].set(oe(this._goalTarget.x, this.lR.x), oe(this._goalTarget.y, this.lR.y), oe(this._goalTarget.z, this.lR.z));
                te.q.LerpToRef(this.target, Pe, Ne, this.lR), 10 * te.q.Distance(this.target, Pe) / Me < Le.d ? (this._goalTarget.set(NaN, NaN, NaN), this.target.hC(Pe), this.setTarget(this.target, !1, !0, !0)) : ee = !0
              }
              if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
                const Pe = te.g.RotationAlphaBetaGammaToRef(oe(this._goalAlpha, this.alpha), oe(this._goalBeta, this.beta), 0, te.k.Quaternion[0]),
                  Me = te.g.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, te.k.Quaternion[1]),
                  qe = te.g.SlerpToRef(Me, Pe, Ne, te.k.Quaternion[2]);
                qe.normalize();
                const ye = qe.toAlphaBetaGammaToRef(te.k.Cz[0]);
                if (this.alpha = ye.x, this.beta = ye.y, qe.isApprox(Pe, Le.d / 5)) {
                  this._goalAlpha = NaN, this._goalBeta = NaN;
                  const ee = Pe.toAlphaBetaGammaToRef(te.k.Cz[0]);
                  this.alpha = ee.x, this.beta = ee.y
                } else ee = !0
              }
              if (isNaN(this._goalRadius) || (this.radius += (Me - this.radius) * Ne, Math.abs(Me / this.radius - 1) < Le.d ? (this._goalRadius = NaN, this.radius = Me) : ee = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
                const Pe = te.k.Vector2[0].set(oe(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), oe(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
                te.o.LerpToRef(this.targetScreenOffset, Pe, Ne, this.targetScreenOffset), te.o.Distance(this.targetScreenOffset, Pe) < Le.d ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.hC(Pe)) : ee = !0
              }
              this._isInterpolating = ee
            }
            this._checkLimits(), super._checkInputs()
          }
          _checkLimits() {
            null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === this.upperBetaLimit ? this.allowUpsideDown && this.beta < -Math.PI && (this.beta = this.beta + 2 * Math.PI) : this.beta > this.upperBetaLimit && (this.beta = this.upperBetaLimit), null !== this.lowerAlphaLimit && this.alpha < this.lowerAlphaLimit && (this.alpha = this.lowerAlphaLimit), null !== this.upperAlphaLimit && this.alpha > this.upperAlphaLimit && (this.alpha = this.upperAlphaLimit), null !== this.lowerRadiusLimit && this.radius < this.lowerRadiusLimit && (this.radius = this.lowerRadiusLimit, this.inertialRadiusOffset = 0), null !== this.upperRadiusLimit && this.radius > this.upperRadiusLimit && (this.radius = this.upperRadiusLimit, this.inertialRadiusOffset = 0), this.target.y = Math.max(this.target.y, this.lowerTargetYLimit)
          }
          rebuildAnglesAndRadius() {
            this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || te.q.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.radius = this._computationVector.length(), 0 === this.radius && (this.radius = 1e-4);
            const ee = this.alpha;
            var Pe, Ne;
            this.alpha = function(ee) {
              let Pe = Math.PI / 2;
              return 0 === ee.x && 0 === ee.z || (Pe = Math.acos(ee.x / Math.sqrt(Math.pow(ee.x, 2) + Math.pow(ee.z, 2)))), ee.z < 0 && (Pe = 2 * Math.PI - Pe), Pe
            }(this._computationVector), this.beta = (Pe = this._computationVector.y, Ne = this.radius, Math.acos(Pe / Ne));
            const Me = Math.round((ee - this.alpha) / (2 * Math.PI));
            this.alpha += 2 * Me * Math.PI, this._checkLimits()
          }
          setPosition(ee) {
            this._position.equals(ee) || (this._position.hC(ee), this.rebuildAnglesAndRadius())
          }
          setTarget(ee) {
            let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
              Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (Me = this.overrideCloneAlphaBetaRadius ?? Me, ee.computeWorldMatrix) Pe && ee.o4 ? this._targetBoundingCenter = ee.o4().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, ee.computeWorldMatrix(), this._targetHost = ee, this.lR = this._getTargetPosition(), this.onMeshTargetChangedObservable.notifyObservers(this._targetHost);
            else {
              const Pe = ee,
                Me = this._getTargetPosition();
              if (Me && !Ne && Me.equals(Pe)) return;
              this._targetHost = null, this.lR = Pe, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
            }
            Me || this.rebuildAnglesAndRadius()
          }
          _getViewMatrix() {
            const ee = Math.cos(this.alpha),
              Pe = Math.sin(this.alpha),
              Ne = Math.cos(this.beta);
            let Me = Math.sin(this.beta);
            0 === Me && (Me = 1e-4), 0 === this.radius && (this.radius = 1e-4);
            const qe = this._getTargetPosition();
            if (this._computationVector.gNe(this.radius * ee * Me, this.radius * Ne, this.radius * Pe * Me), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || te.q.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationVector), qe.addToRef(this._computationVector, this._newPosition), this.W4().collisionsEnabled && this.checkCollisions) {
              const ee = this.W4().collisionCoordinator;
              this._collider || (this._collider = ee.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, ee.getNewPosition(this._position, this._collisionVelocity, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
            } else {
              this._position.hC(this._newPosition);
              let ee = this.upVector;
              this.allowUpsideDown && Me < 0 && (ee = ee.GR()), this._computeViewMatrix(this._position, qe, ee), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
            }
            return this._currentTarget.hC(qe), this._viewMatrix
          }
          zoomOn(ee) {
            let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            ee = ee || this.W4().meshes;
            const Ne = Qe.d.MinMax(ee);
            let Me = this._calculateLowerRadiusFromModelBoundingSphere(Ne.min, Ne.max);
            if (Me = Math.max(Math.min(Me, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = Me * this.zoomOnFactor, this.mode === de.d.ORTHOGRAPHIC_CAMERA) {
              const ee = this.W4().IH().getAspectRatio(this),
                Pe = Me * this.zoomOnFactor / 2;
              this.orthoLeft = -Pe * ee, this.orthoRight = Pe * ee, this.orthoBottom = -Pe, this.orthoTop = Pe
            }
            this.focusOn({
              min: Ne.min,
              max: Ne.max,
              distance: Me
            }, Pe)
          }
          focusOn(ee) {
            let Pe, Ne, Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (void 0 === ee.min) {
              const Me = ee || this.W4().meshes;
              Pe = Qe.d.MinMax(Me), Ne = te.q.Distance(Pe.min, Pe.max)
            } else {
              Pe = ee, Ne = ee.distance
            }
            this.lR = Qe.d.Center(Pe), Me || (this.maxZ = 2 * Ne)
          }
          createRigCamera(Pe, Ne) {
            let Me = 0;
            switch (this.cameraRigMode) {
              case de.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case de.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case de.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case de.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case de.d.RIG_MODE_VR:
                Me = this._cameraRigParams.stereoHalfAngle * (0 === Ne ? 1 : -1);
                break;
              case de.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                Me = this._cameraRigParams.stereoHalfAngle * (0 === Ne ? -1 : 1)
            }
            const qe = new ee(Pe, this.alpha + Me, this.beta, this.radius, this.lR, this.W4());
            return qe._cameraRigParams = {}, qe.isRigCamera = !0, qe.rigParent = this, qe.upVector = this.upVector, qe.mode = this.mode, qe.orthoLeft = this.orthoLeft, qe.orthoRight = this.orthoRight, qe.orthoBottom = this.orthoBottom, qe.orthoTop = this.orthoTop, qe
          }
          _updateRigCameras() {
            const ee = this._rigCameras[0],
              Pe = this._rigCameras[1];
            switch (ee.beta = Pe.beta = this.beta, this.cameraRigMode) {
              case de.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case de.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case de.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case de.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
              case de.d.RIG_MODE_VR:
                ee.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, Pe.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
                break;
              case de.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
                ee.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, Pe.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
            }
            super._updateRigCameras()
          }
          _calculateLowerRadiusFromModelBoundingSphere(ee, Pe) {
            let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            const Me = te.q.Distance(ee, Pe),
              qe = this.W4().IH().getAspectRatio(this),
              ye = Math.tan(this.fov / 2),
              Ye = ye * qe,
              le = .5 * Me * Ne,
              se = le * Math.sqrt(1 + 1 / (Ye * Ye)),
              Qe = le * Math.sqrt(1 + 1 / (ye * ye));
            return Math.max(se, Qe)
          }
          dispose() {
            this.inputs.clear(), super.dispose()
          }
          getClassName() {
            return "ArcRotateCamera"
          }
        }, (() => {
          const Ye = "function" === typeof Symbol && Symbol.metadata ? Object.create(fe[Symbol.metadata] ?? null) : void 0;
          Pe = [(0, ye.K)()], Ne = [(0, ye.K)()], Me = [(0, ye.K)()], se = [(0, ye.K)()], xe = [(0, ye.G)("target")], Re = [(0, ye.y)("targetHost")], he = [(0, ye.K)()], ue = [(0, ye.K)()], Fe = [(0, ye.K)()], Ze = [(0, ye.K)()], je = [(0, ye.K)()], Ke = [(0, ye.K)()], ze = [(0, ye.K)()], We = [(0, ye.K)()], ke = [(0, ye.K)()], De = [(0, ye.K)()], Je = [(0, ye.K)()], ve = [(0, ye.K)()], pe = [(0, ye.K)()], Ae = [(0, ye.K)()], Ue = [(0, ye.G)()], we = [(0, ye.K)()], Ee = [(0, ye.K)()], ge = [(0, ye.K)()], Ge = [(0, ye.F)()], re = [(0, ye.K)()], Be = [(0, ye.K)()], Ce = [(0, ye.K)()], (0, qe.j)(ee, null, he, {
            kind: "getter",
            name: "inertialAlphaOffset",
            static: !1,
            private: !1,
            access: {
              has: ee => "inertialAlphaOffset" in ee,
              get: ee => ee.inertialAlphaOffset
            },
            metadata: Ye
          }, null, Ie), (0, qe.j)(ee, null, ue, {
            kind: "getter",
            name: "inertialBetaOffset",
            static: !1,
            private: !1,
            access: {
              has: ee => "inertialBetaOffset" in ee,
              get: ee => ee.inertialBetaOffset
            },
            metadata: Ye
          }, null, Ie), (0, qe.j)(ee, null, Fe, {
            kind: "getter",
            name: "inertialRadiusOffset",
            static: !1,
            private: !1,
            access: {
              has: ee => "inertialRadiusOffset" in ee,
              get: ee => ee.inertialRadiusOffset
            },
            metadata: Ye
          }, null, Ie), (0, qe.j)(ee, null, we, {
            kind: "getter",
            name: "panningInertia",
            static: !1,
            private: !1,
            access: {
              has: ee => "panningInertia" in ee,
              get: ee => ee.panningInertia
            },
            metadata: Ye
          }, null, Ie), (0, qe.j)(ee, null, Ee, {
            kind: "getter",
            name: "zoomToMouseLocation",
            static: !1,
            private: !1,
            access: {
              has: ee => "zoomToMouseLocation" in ee,
              get: ee => ee.zoomToMouseLocation
            },
            metadata: Ye
          }, null, Ie), (0, qe.j)(null, null, Pe, {
            kind: "field",
            name: "alpha",
            static: !1,
            private: !1,
            access: {
              has: ee => "alpha" in ee,
              get: ee => ee.alpha,
              set: (ee, Pe) => {
                ee.alpha = Pe
              }
            },
            metadata: Ye
          }, ie, Oe), (0, qe.j)(null, null, Ne, {
            kind: "field",
            name: "beta",
            static: !1,
            private: !1,
            access: {
              has: ee => "beta" in ee,
              get: ee => ee.beta,
              set: (ee, Pe) => {
                ee.beta = Pe
              }
            },
            metadata: Ye
          }, ce, ae), (0, qe.j)(null, null, Me, {
            kind: "field",
            name: "radius",
            static: !1,
            private: !1,
            access: {
              has: ee => "radius" in ee,
              get: ee => ee.radius,
              set: (ee, Pe) => {
                ee.radius = Pe
              }
            },
            metadata: Ye
          }, be, eP), (0, qe.j)(null, null, se, {
            kind: "field",
            name: "overrideCloneAlphaBetaRadius",
            static: !1,
            private: !1,
            access: {
              has: ee => "overrideCloneAlphaBetaRadius" in ee,
              get: ee => ee.overrideCloneAlphaBetaRadius,
              set: (ee, Pe) => {
                ee.overrideCloneAlphaBetaRadius = Pe
              }
            },
            metadata: Ye
          }, PP, NP), (0, qe.j)(null, null, xe, {
            kind: "field",
            name: "lR",
            static: !1,
            private: !1,
            access: {
              has: ee => "lR" in ee,
              get: ee => ee.lR,
              set: (ee, Pe) => {
                ee.lR = Pe
              }
            },
            metadata: Ye
          }, MP, qP), (0, qe.j)(null, null, Re, {
            kind: "field",
            name: "_targetHost",
            static: !1,
            private: !1,
            access: {
              has: ee => "_targetHost" in ee,
              get: ee => ee._targetHost,
              set: (ee, Pe) => {
                ee._targetHost = Pe
              }
            },
            metadata: Ye
          }, yP, YP), (0, qe.j)(null, null, Ze, {
            kind: "field",
            name: "lowerAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: ee => "lowerAlphaLimit" in ee,
              get: ee => ee.lowerAlphaLimit,
              set: (ee, Pe) => {
                ee.lowerAlphaLimit = Pe
              }
            },
            metadata: Ye
          }, tP, lP), (0, qe.j)(null, null, je, {
            kind: "field",
            name: "upperAlphaLimit",
            static: !1,
            private: !1,
            access: {
              has: ee => "upperAlphaLimit" in ee,
              get: ee => ee.upperAlphaLimit,
              set: (ee, Pe) => {
                ee.upperAlphaLimit = Pe
              }
            },
            metadata: Ye
          }, sP, QP), (0, qe.j)(null, null, Ke, {
            kind: "field",
            name: "lowerBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: ee => "lowerBetaLimit" in ee,
              get: ee => ee.lowerBetaLimit,
              set: (ee, Pe) => {
                ee.lowerBetaLimit = Pe
              }
            },
            metadata: Ye
          }, xP, RP), (0, qe.j)(null, null, ze, {
            kind: "field",
            name: "upperBetaLimit",
            static: !1,
            private: !1,
            access: {
              has: ee => "upperBetaLimit" in ee,
              get: ee => ee.upperBetaLimit,
              set: (ee, Pe) => {
                ee.upperBetaLimit = Pe
              }
            },
            metadata: Ye
          }, LP, mP), (0, qe.j)(null, null, We, {
            kind: "field",
            name: "lowerRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: ee => "lowerRadiusLimit" in ee,
              get: ee => ee.lowerRadiusLimit,
              set: (ee, Pe) => {
                ee.lowerRadiusLimit = Pe
              }
            },
            metadata: Ye
          }, hP, uP), (0, qe.j)(null, null, ke, {
            kind: "field",
            name: "upperRadiusLimit",
            static: !1,
            private: !1,
            access: {
              has: ee => "upperRadiusLimit" in ee,
              get: ee => ee.upperRadiusLimit,
              set: (ee, Pe) => {
                ee.upperRadiusLimit = Pe
              }
            },
            metadata: Ye
          }, HP, XP), (0, qe.j)(null, null, De, {
            kind: "field",
            name: "lowerTargetYLimit",
            static: !1,
            private: !1,
            access: {
              has: ee => "lowerTargetYLimit" in ee,
              get: ee => ee.lowerTargetYLimit,
              set: (ee, Pe) => {
                ee.lowerTargetYLimit = Pe
              }
            },
            metadata: Ye
          }, dP, VP), (0, qe.j)(null, null, Je, {
            kind: "field",
            name: "inertialPanningX",
            static: !1,
            private: !1,
            access: {
              has: ee => "inertialPanningX" in ee,
              get: ee => ee.inertialPanningX,
              set: (ee, Pe) => {
                ee.inertialPanningX = Pe
              }
            },
            metadata: Ye
          }, FP, SP), (0, qe.j)(null, null, ve, {
            kind: "field",
            name: "inertialPanningY",
            static: !1,
            private: !1,
            access: {
              has: ee => "inertialPanningY" in ee,
              get: ee => ee.inertialPanningY,
              set: (ee, Pe) => {
                ee.inertialPanningY = Pe
              }
            },
            metadata: Ye
          }, ZP, jP), (0, qe.j)(null, null, pe, {
            kind: "field",
            name: "pinchToPanMaxDistance",
            static: !1,
            private: !1,
            access: {
              has: ee => "pinchToPanMaxDistance" in ee,
              get: ee => ee.pinchToPanMaxDistance,
              set: (ee, Pe) => {
                ee.pinchToPanMaxDistance = Pe
              }
            },
            metadata: Ye
          }, KP, zP), (0, qe.j)(null, null, Ae, {
            kind: "field",
            name: "panningDistanceLimit",
            static: !1,
            private: !1,
            access: {
              has: ee => "panningDistanceLimit" in ee,
              get: ee => ee.panningDistanceLimit,
              set: (ee, Pe) => {
                ee.panningDistanceLimit = Pe
              }
            },
            metadata: Ye
          }, WP, kP), (0, qe.j)(null, null, Ue, {
            kind: "field",
            name: "panningOriginTarget",
            static: !1,
            private: !1,
            access: {
              has: ee => "panningOriginTarget" in ee,
              get: ee => ee.panningOriginTarget,
              set: (ee, Pe) => {
                ee.panningOriginTarget = Pe
              }
            },
            metadata: Ye
          }, DP, JP), (0, qe.j)(null, null, ge, {
            kind: "field",
            name: "zoomOnFactor",
            static: !1,
            private: !1,
            access: {
              has: ee => "zoomOnFactor" in ee,
              get: ee => ee.zoomOnFactor,
              set: (ee, Pe) => {
                ee.zoomOnFactor = Pe
              }
            },
            metadata: Ye
          }, vP, pP), (0, qe.j)(null, null, Ge, {
            kind: "field",
            name: "targetScreenOffset",
            static: !1,
            private: !1,
            access: {
              has: ee => "targetScreenOffset" in ee,
              get: ee => ee.targetScreenOffset,
              set: (ee, Pe) => {
                ee.targetScreenOffset = Pe
              }
            },
            metadata: Ye
          }, AP, nP), (0, qe.j)(null, null, re, {
            kind: "field",
            name: "allowUpsideDown",
            static: !1,
            private: !1,
            access: {
              has: ee => "allowUpsideDown" in ee,
              get: ee => ee.allowUpsideDown,
              set: (ee, Pe) => {
                ee.allowUpsideDown = Pe
              }
            },
            metadata: Ye
          }, UP, wP), (0, qe.j)(null, null, Be, {
            kind: "field",
            name: "useInputToRestoreState",
            static: !1,
            private: !1,
            access: {
              has: ee => "useInputToRestoreState" in ee,
              get: ee => ee.useInputToRestoreState,
              set: (ee, Pe) => {
                ee.useInputToRestoreState = Pe
              }
            },
            metadata: Ye
          }, EP, TP), (0, qe.j)(null, null, Ce, {
            kind: "field",
            name: "restoreStateInterpolationFactor",
            static: !1,
            private: !1,
            access: {
              has: ee => "restoreStateInterpolationFactor" in ee,
              get: ee => ee.restoreStateInterpolationFactor,
              set: (ee, Pe) => {
                ee.restoreStateInterpolationFactor = Pe
              }
            },
            metadata: Ye
          }, oP, gP), Ye && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ye
          })
        })(), ee
      })(),
      Ge = !1;
    Ge || (Ge = !0, se.b.AddNodeConstructor("ArcRotateCamera", ((ee, Pe) => () => new ge(ee, 0, 0, 1, te.q.Zero(), Pe))), (0, Ue.g)("BABYLON.ArcRotateCamera", ge))
  },
  45450: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => de
    });
    var Me = Ne(43148),
      qe = Ne(43155),
      ye = Ne(43007),
      Ye = Ne(43110),
      te = Ne(43141),
      le = Ne(45456),
      se = Ne(43137),
      Qe = Ne(42938),
      xe = Ne(43177),
      Re = Ne(42931),
      Le = Ne(42956),
      me = Ne(43191),
      he = Ne(43163),
      ue = Ne(43224);
    var He = Ne(43016);
    let Xe = !1;
    let de = (() => {
        var ee;
        let Pe, Ne, se, de, Ve, Fe, Se, Ze, je, Ke = te.d,
          ze = [],
          We = [],
          ke = [],
          De = [],
          Je = [],
          ve = [],
          pe = [],
          Ae = [],
          ne = [],
          Ue = [],
          we = [],
          Ee = [],
          Te = [],
          oe = [],
          ge = [];
        return ee = class extends Ke {
          set boundingBoxSize(ee) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(ee)) return;
            this._boundingBoxSize = ee;
            const Pe = this.W4();
            Pe && Pe.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(ee) {
            this._rotationY = ee, this.setReflectionTextureMatrix(Ye.c.RotationY(this._rotationY))
          }
          get rotationY() {
            return this._rotationY
          }
          get noMipmap() {
            return this._noMipmap
          }
          get forcedExtension() {
            return this._forcedExtension
          }
          constructor(ee, Pe) {
            let Ne, qe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              ye = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              te = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              se = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              xe = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              de = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              Ve = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              Fe = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Se = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              Ze = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              je = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              Ke = arguments.length > 13 ? arguments[13] : void 0,
              Ge = arguments.length > 14 ? arguments[14] : void 0;
            super(Pe), this._delayedOnLoad = (0, Me.l)(this, ze), this.onLoadObservable = new Qe.b, this.url = (0, Me.l)(this, We, void 0), this.boundingBoxPosition = ((0, Me.l)(this, ke), (0, Me.l)(this, De, Ye.q.Zero())), this._boundingBoxSize = (0, Me.l)(this, Je), this._rotationY = 0, this._files = (0, Me.l)(this, ve, null), this._forcedExtension = ((0, Me.l)(this, pe), (0, Me.l)(this, Ae, null)), this._extensions = ((0, Me.l)(this, ne), (0, Me.l)(this, Ue, null)), this._textureMatrix = ((0, Me.l)(this, we), (0, Me.l)(this, Ee, void 0)), this._textureMatrixRefraction = ((0, Me.l)(this, Te), (0, Me.l)(this, oe, new Ye.c)), this._format = (0, Me.l)(this, ge), this._buffer = null, Xe || (Xe = !0, He.d.prototype._partialLoadFile = function(ee, Pe, Ne, Me) {
              let qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(ee, (ee => {
                Ne[Pe] = ee, Ne._internalCount++, 6 === Ne._internalCount && Me(Ne)
              }), void 0, void 0, !0, ((ee, Pe) => {
                qe && ee && qe(ee.status + " " + ee.statusText, Pe)
              }))
            }, He.d.prototype._cascadeLoadFiles = function(ee, Pe, Ne) {
              let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const qe = [];
              qe._internalCount = 0;
              for (let ye = 0; ye < 6; ye++) this._partialLoadFile(Ne[ye], ye, qe, Pe, Me)
            }, He.d.prototype._cascadeLoadImgs = function(ee, Pe, Ne, Me) {
              let qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                ye = arguments.length > 5 ? arguments[5] : void 0;
              const Ye = [];
              Ye._internalCount = 0;
              for (let te = 0; te < 6; te++) this._partialLoadImg(Me[te], te, Ye, ee, Pe, Ne, qe, ye)
            }, He.d.prototype._partialLoadImg = function(ee, Pe, Ne, Me, qe, ye) {
              let Ye = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                te = arguments.length > 7 ? arguments[7] : void 0;
              const le = (0, he.b)();
              (0, me.r)(ee, (ee => {
                Ne[Pe] = ee, Ne._internalCount++, Me && Me.removePendingData(le), 6 === Ne._internalCount && ye && ye(qe, Ne)
              }), ((ee, Pe) => {
                Me && Me.removePendingData(le), Ye && Ye(ee, Pe)
              }), Me ? Me.offlineProvider : null, te), Me && Me.addPendingData(le)
            }, He.d.prototype.createCubeTextureBase = function(ee, Pe, Ne, Me) {
              let qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                Ye = arguments.length > 6 ? arguments[6] : void 0,
                te = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                le = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                se = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                Qe = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                xe = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                me = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                he = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                He = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                Xe = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const de = xe || new Re.e(this, 7);
              de.isCube = !0, de.url = ee, de.generateMipMaps = !Me, de._lodGenerationScale = se, de._lodGenerationOffset = Qe, de._useSRGBBuffer = !!He && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!Me), de !== xe && (de.label = ee.substring(0, 60)), this._doNotHandleContextLost || (de._extension = te, de._files = Ne, de._buffer = Xe);
              const Ve = ee;
              this._transformTextureUrl && !xe && (ee = this._transformTextureUrl(ee));
              const Fe = te ?? function(ee) {
                  const Pe = ee.split("?")[0],
                    Ne = Pe.lastIndexOf(".");
                  return Ne > -1 ? Pe.substring(Ne).toLowerCase() : ""
                }(ee),
                Se = (0, ue.b)(Fe),
                Ze = (ee, Pe) => {
                  de.dispose(), ye ? ye(ee, Pe) : ee && Le.c.Warn(ee)
                },
                je = (ye, xe) => {
                  ee === Ve ? ye && Ze(ye.status + " " + ye.statusText, xe) : (Le.c.Warn(`Failed to load ${ee}, falling back to the ${Ve}`), this.createCubeTextureBase(Ve, Pe, Ne, !!Me, qe, Ze, Ye, te, le, se, Qe, de, me, he, He, Xe))
                };
              if (Se) Se.then((Me => {
                const ye = ee => {
                  me && me(de, ee), Me.loadCubeData(ee, de, le, qe, ((ee, Pe) => {
                    Ze(ee, Pe)
                  }))
                };
                Xe ? ye(Xe) : Ne && 6 === Ne.length ? Me.supportCascades ? this._cascadeLoadFiles(Pe, (ee => ye(ee.map((ee => new Uint8Array(ee))))), Ne, Ze) : Ze("Textures type does not support cascades.") : this._loadFile(ee, (ee => ye(new Uint8Array(ee))), void 0, Pe ? Pe.offlineProvider || null : void 0, !0, je)
              }));
              else {
                if (!Ne || 0 === Ne.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(Pe, de, ((ee, Pe) => {
                  he && he(ee, Pe)
                }), Ne, Ze)
              }
              return this._internalTexturesCache.push(de), de
            }), this.name = ee, this.url = ee, this._noMipmap = ye, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = Ye.c.Identity(), this.coordinatesMode = le.g.CUBIC_MODE;
            let re = null;
            null === qe || Array.isArray(qe) ? (this._noMipmap = ye, this._format = de, this._createPolynomials = Se, Ne = qe, this._loaderOptions = Ke, this._useSRGBBuffer = Ge, this._lodScale = Ze, this._lodOffset = je) : (Ne = qe.extensions ?? null, this._noMipmap = qe.noMipmap ?? !1, te = qe.files ?? null, re = qe.buffer ?? null, this._format = qe.format ?? 5, Ve = qe.prefiltered ?? !1, Fe = qe.forcedExtension ?? null, this._createPolynomials = qe.createPolynomials ?? !1, this._lodScale = qe.lodScale ?? .8, this._lodOffset = qe.lodOffset ?? 0, this._loaderOptions = qe.loaderOptions, this._useSRGBBuffer = qe.useSRGBBuffer, this._sphericalPolynomialTargetSize = qe.sphericalPolynomialTargetSize ?? 0, se = qe.onLoad ?? null, xe = qe.onError ?? null), (ee || te) && this.updateURL(ee, Fe, se, Ve, xe, Ne, this.W4()?.useDelayedTextureLoading, te, re)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(ee) {
            let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Ye = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              te = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              le = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = ee), this.url = ee, Pe && (this._forcedExtension = Pe);
            const se = ee.lastIndexOf("."),
              Qe = Pe || (se > -1 ? ee.substring(se).toLowerCase() : ""),
              xe = 0 === Qe.indexOf(".dds"),
              Re = 0 === Qe.indexOf(".env"),
              Le = 0 === Qe.indexOf(".basis");
            if (Re ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = Me, Me && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), te) this._files = te;
            else if (Le || Re || xe || ye || (ye = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, ye) {
              for (let Pe = 0; Pe < ye.length; Pe++) this._files.push(ee + ye[Pe]);
              this._extensions = ye
            }
            this._buffer = le, Ye ? (this.delayLoadState = 4, this._delayedOnLoad = Ne, this._delayedOnError = qe) : this._loadTexture(Ne, qe)
          }
          delayLoad(ee) {
            4 === this.delayLoadState && (ee && (this._forcedExtension = ee), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(ee) {
            if (ee.updateFlag === this._textureMatrix.updateFlag) return;
            if (ee.isIdentity() !== this._textureMatrix.isIdentity() && this.W4()?.markAllMaterialsAsDirty(1, (ee => -1 !== ee.getActiveTextures().indexOf(this))), this._textureMatrix = ee, !this.W4()?.useRightHandedSystem) return;
            const Pe = Ye.k.Cz[0],
              Ne = Ye.k.Quaternion[0],
              Me = Ye.k.Cz[1];
            this._textureMatrix.decompose(Pe, Ne, Me), Ne.z *= -1, Ne.w *= -1, Ye.c.ComposeToRef(Pe, Ne, Me, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.W4()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const Ne = this.W4(),
              Me = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const qe = () => {
                this.onLoadObservable.notifyObservers(this), Me && (Me.dispose(), this.W4()?.markAllMaterialsAsDirty(1)), ee && ee()
              },
              Ye = (ee, Ne) => {
                this._loadingError = !0, this._errorObject = {
                  message: ee,
                  exception: Ne
                }, Pe && Pe(ee, Ne), le.g.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? ye.d.SetImmediate((() => qe())) : this._texture.onLoadedObservable.add((() => qe())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, Ne, this._lodScale, this._lodOffset, ee, Ye, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, Ne, this._files, this._noMipmap, ee, Ye, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let Pe = 0;
            const Ne = this.irradianceTexture,
              Me = xe.e.Clone((() => {
                const Ne = new ee(this.url, this.W4() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return Pe = Ne.uniqueId, Ne
              }), this);
            return Me.uniqueId = Pe, Ne && !this.irradianceTexture && (this.irradianceTexture = Ne), Me
          }
        }, (() => {
          const ye = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ke[Symbol.metadata] ?? null) : void 0;
          Pe = [(0, qe.K)()], Ne = [(0, qe.G)()], se = [(0, qe.G)()], de = [(0, qe.K)("rotationY")], Ve = [(0, qe.K)("files")], Fe = [(0, qe.K)("forcedExtension")], Se = [(0, qe.K)("extensions")], Ze = [(0, qe.u)("textureMatrix")], je = [(0, qe.u)("textureMatrixRefraction")], (0, Me.j)(ee, null, se, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: ee => "boundingBoxSize" in ee,
              get: ee => ee.boundingBoxSize
            },
            metadata: ye
          }, null, ze), (0, Me.j)(ee, null, de, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: ee => "rotationY" in ee,
              set: (ee, Pe) => {
                ee.rotationY = Pe
              }
            },
            metadata: ye
          }, null, ze), (0, Me.j)(null, null, Pe, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: ee => "url" in ee,
              get: ee => ee.url,
              set: (ee, Pe) => {
                ee.url = Pe
              }
            },
            metadata: ye
          }, We, ke), (0, Me.j)(null, null, Ne, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: ee => "boundingBoxPosition" in ee,
              get: ee => ee.boundingBoxPosition,
              set: (ee, Pe) => {
                ee.boundingBoxPosition = Pe
              }
            },
            metadata: ye
          }, De, Je), (0, Me.j)(null, null, Ve, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: ee => "_files" in ee,
              get: ee => ee._files,
              set: (ee, Pe) => {
                ee._files = Pe
              }
            },
            metadata: ye
          }, ve, pe), (0, Me.j)(null, null, Fe, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: ee => "_forcedExtension" in ee,
              get: ee => ee._forcedExtension,
              set: (ee, Pe) => {
                ee._forcedExtension = Pe
              }
            },
            metadata: ye
          }, Ae, ne), (0, Me.j)(null, null, Se, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: ee => "_extensions" in ee,
              get: ee => ee._extensions,
              set: (ee, Pe) => {
                ee._extensions = Pe
              }
            },
            metadata: ye
          }, Ue, we), (0, Me.j)(null, null, Ze, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: ee => "_textureMatrix" in ee,
              get: ee => ee._textureMatrix,
              set: (ee, Pe) => {
                ee._textureMatrix = Pe
              }
            },
            metadata: ye
          }, Ee, Te), (0, Me.j)(null, null, je, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: ee => "_textureMatrixRefraction" in ee,
              get: ee => ee._textureMatrixRefraction,
              set: (ee, Pe) => {
                ee._textureMatrixRefraction = Pe
              }
            },
            metadata: ye
          }, oe, ge), ye && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ye
          })
        })(), ee
      })(),
      Ve = !1;

    function Fe(ee, Pe, Ne) {
      let Me = "";
      for (const qe of ee) Me += qe;
      return new de(Me, Pe, null, Ne, ee)
    }

    function Se(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        Me = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const qe = Pe.useDelayedTextureLoading;
      Pe.useDelayedTextureLoading = !1;
      const ye = new de(ee, Pe, null, !1, null, null, null, void 0, !0, Ne, Me);
      return Pe.useDelayedTextureLoading = qe, ye
    }

    function Ze(ee, Pe, Ne) {
      const Me = xe.e.Parse((() => {
        let Me = !1;
        return ee.prefiltered && (Me = ee.prefiltered), new de(Ne + (ee.url ?? ee.name), Pe, ee.extensions, !1, ee.files || null, null, null, void 0, Me, ee.forcedExtension)
      }), ee, Pe);
      if (ee.boundingBoxPosition && (Me.boundingBoxPosition = Ye.q.FromArray(ee.boundingBoxPosition)), ee.boundingBoxSize && (Me.boundingBoxSize = Ye.q.FromArray(ee.boundingBoxSize)), ee.animations)
        for (let qe = 0; qe < ee.animations.length; qe++) {
          const Pe = ee.animations[qe],
            Ne = (0, se.d)("BABYLON.Animation");
          Ne && Me.animations.push(Ne.Parse(Pe))
        }
      return Me
    }
    Ve || (Ve = !0, de.CreateFromImages = Fe, de.CreateFromPrefilteredData = Se, de.Parse = Ze, le.g._CubeTextureParser = Ze, (0, se.g)("BABYLON.CubeTexture", de))
  },
  45500: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => se
    });
    var Me = Ne(42956),
      qe = Ne(45456),
      ye = Ne(43062),
      Ye = Ne(42946),
      te = Ne(42931);
    let le = !1;
    class se extends qe.g {
      constructor(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          se = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Qe = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          xe = arguments.length > 6 ? arguments[6] : void 0;
        const Re = !Ne || Ne._isScene;
        super(null, Re ? Ne : Ne?.AN, Re ? !Me : Ne, xe, se, void 0, void 0, void 0, void 0, Qe), le || (le = !0, Ye.ThinEngine.prototype.createDynamicTexture = function(ee, Pe, Ne, Me) {
          const qe = new te.e(this, 4);
          return qe.baseWidth = ee, qe.baseHeight = Pe, Ne && (ee = this.needPOTTextures ? (0, ye.g)(ee, this._caps.maxTextureSize) : ee, Pe = this.needPOTTextures ? (0, ye.g)(Pe, this._caps.maxTextureSize) : Pe), qe.width = ee, qe.height = Pe, qe.isReady = !1, qe.generateMipMaps = Ne, qe.samplingMode = Me, this.updateTextureSamplingMode(Me, qe), this._internalTexturesCache.push(qe), qe
        }, Ye.ThinEngine.prototype.updateDynamicTexture = function(ee, Pe, Ne) {
          let Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            qe = arguments.length > 4 ? arguments[4] : void 0,
            ye = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!ee) return;
          const Ye = this._gl,
            te = Ye.TEXTURE_2D,
            le = this._bindTextureDirectly(te, ee, !0, ye);
          this._unpackFlipY(void 0 === Ne ? ee.invertY : Ne), Me && Ye.pixelStorei(Ye.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const se = this._getWebGLTextureType(ee.type),
            Qe = this._getInternalFormat(qe || ee.format),
            xe = this._getRGBABufferInternalSizedFormat(ee.type, Qe);
          Ye.texImage2D(te, 0, xe, Qe, se, Pe), ee.generateMipMaps && Ye.generateMipmap(te), le || this._bindTextureDirectly(te, null), Me && Ye.pixelStorei(Ye.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), qe && (ee.format = qe), ee._dynamicTextureSource = Pe, ee._premulAlpha = Me, ee.invertY = Ne || !1, ee.isReady = !0
        }), this.name = ee, this.wrapU = qe.g.CLAMP_ADDRESSMODE, this.wrapV = qe.g.CLAMP_ADDRESSMODE, this._generateMipMaps = Me;
        const Le = this._getEngine();
        if (!Le) return;
        if (Pe.getContext) this._canvas = Pe, this._ownCanvas = !1, this._texture = Le.createDynamicTexture(this._canvas.width, this._canvas.height, Me, se);
        else {
          this._canvas = Le.createCanvas(1, 1), this._ownCanvas = !0;
          const ee = Pe;
          ee.width || 0 === ee.width ? this._texture = Le.createDynamicTexture(ee.width, ee.height, Me, se) : this._texture = Le.createDynamicTexture(Pe, Pe, Me, se)
        }
        const me = this.getSize();
        this._canvas.width !== me.width && (this._canvas.width = me.width), this._canvas.height !== me.height && (this._canvas.height = me.height), this._context = this._canvas.getContext("2d")
      }
      getClassName() {
        return "DynamicTexture"
      }
      get canRescale() {
        return !0
      }
      _recreate(ee) {
        this._canvas.width = ee.width, this._canvas.height = ee.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(ee.width, ee.height, this._generateMipMaps, this.samplingMode)
      }
      scale(ee) {
        const Pe = this.getSize();
        Pe.width *= ee, Pe.height *= ee, this._recreate(Pe)
      }
      scaleTo(ee, Pe) {
        const Ne = this.getSize();
        Ne.width = ee, Ne.height = Pe, this._recreate(Ne)
      }
      getContext() {
        return this._context
      }
      clear(ee) {
        const Pe = this.getSize();
        ee && (this._context.fillStyle = ee), this._context.clearRect(0, 0, Pe.width, Pe.height)
      }
      update(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === ee || ee, Pe, this._format || void 0, void 0, Ne)
      }
      drawText(ee, Pe, Ne, Me, qe, ye, Ye) {
        let te = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const le = this.getSize();
        if (ye && (this._context.fillStyle = ye, this._context.fillRect(0, 0, le.width, le.height)), this._context.font = Me, null === Pe || void 0 === Pe) {
          const Ne = this._context.measureText(ee);
          Pe = (le.width - Ne.width) / 2
        }
        if (null === Ne || void 0 === Ne) {
          const ee = parseInt(Me.replace(/\D/g, ""));
          Ne = le.height / 2 + ee / 3.65
        }
        this._context.fillStyle = qe || "", this._context.fillText(ee, Pe, Ne), te && this.update(Ye)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const ee = this.W4();
        if (!ee) return this;
        const Pe = this.getSize(),
          Ne = new se(this.name, Pe, ee, this._generateMipMaps);
        return Ne.hasAlpha = this.hasAlpha, Ne.level = this.level, Ne.wrapU = this.wrapU, Ne.wrapV = this.wrapV, Ne
      }
      serialize() {
        const ee = this.W4();
        ee && !ee.isReady() && Me.c.Warn("The scene must be ready before serializing the dynamic texture");
        const Pe = super.serialize();
        return se._IsCanvasElement(this._canvas) && (Pe.base64String = this._canvas.toDataURL()), Pe.invertY = this._invertY, Pe.samplingMode = this.samplingMode, Pe
      }
      static _IsCanvasElement(ee) {
        return void 0 !== ee.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  45473: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe
    });
    var Me = Ne(45456);
    class qe extends Me.g {
      get depth() {
        return this._depth
      }
      constructor(ee, Pe, Ne, qe, ye, Ye) {
        let te = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          le = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          se = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Me.g.TRILINEAR_SAMPLINGMODE,
          Qe = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          xe = arguments.length > 10 ? arguments[10] : void 0,
          Re = arguments.length > 11 ? arguments[11] : void 0;
        super(null, Ye, !te, le), this.format = ye, this._texture = Ye.IH().createRawTexture2DArray(ee, Pe, Ne, qe, ye, te, le, se, null, Qe, xe ?? 0, Re), this._depth = qe, this.is2DArray = !0
      }
      update(ee) {
        this.updateMipLevel(ee, 0)
      }
      updateMipLevel(ee, Pe) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, ee, this._texture.format, this._texture.invertY, null, this._texture.type, Pe)
      }
      static CreateRGBATexture(ee, Pe, Ne, Me, ye) {
        return new qe(ee, Pe, Ne, Me, 5, ye, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  45463: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Me.g
    });
    var Me = Ne(45456);
    (0, Me.d)()
  },
  45467: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me.e
    });
    var Me = Ne(43498);
    (0, Me.h)()
  },
  45435: (ee, Pe, Ne) => {
    (0, Ne(43574).h)()
  },
  45485: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Me.d
    });
    var Me = Ne(43531);
    (0, Me.e)()
  },
  44614: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me.f
    });
    var Me = Ne(43567);
    (0, Me.b)()
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);