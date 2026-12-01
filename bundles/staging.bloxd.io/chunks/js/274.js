/*! For license information please see 1zrnn8.274.d603f80a.chunk.js.LICENSE.txt */
export const id = 274;
export const ids = [274, 281];
export const modules = {
  40816: ee => {
    ee.exports = function(ee) {
      return null != ee && null != ee.constructor && "function" === typeof ee.constructor.isBuffer && ee.constructor.isBuffer(ee)
    }
  },
  40803: (ee, Me, Pe) => {
    var Be = Pe(40808),
      fe = Pe(40810),
      Ee = Pe(40816);
    Pe.g.__TYPEDARRAY_POOL || (Pe.g.__TYPEDARRAY_POOL = {
      UINT8: fe([32, 0]),
      UINT16: fe([32, 0]),
      UINT32: fe([32, 0]),
      INT8: fe([32, 0]),
      INT16: fe([32, 0]),
      INT32: fe([32, 0]),
      FLOAT: fe([32, 0]),
      DOUBLE: fe([32, 0]),
      DATA: fe([32, 0]),
      UINT8C: fe([32, 0]),
      BUFFER: fe([32, 0])
    });
    var Ne = "undefined" !== typeof Uint8ClampedArray,
      Qe = Pe.g.__TYPEDARRAY_POOL;
    Qe.UINT8C || (Qe.UINT8C = fe([32, 0])), Qe.BUFFER || (Qe.BUFFER = fe([32, 0]));
    var Fe = Qe.DATA,
      ge = Qe.BUFFER;

    function Ue(ee) {
      if (ee) {
        var Me = ee.length || ee.byteLength,
          Pe = Be.log2(Me);
        Fe[Pe].push(ee)
      }
    }

    function Ke(ee) {
      ee = Be.nextPow2(ee);
      var Me = Be.log2(ee),
        Pe = Fe[Me];
      return Pe.length > 0 ? Pe.pop() : new ArrayBuffer(ee)
    }

    function ke(ee) {
      return new Uint8Array(Ke(ee), 0, ee)
    }

    function ie(ee) {
      return new Uint16Array(Ke(2 * ee), 0, ee)
    }

    function de(ee) {
      return new Uint32Array(Ke(4 * ee), 0, ee)
    }

    function me(ee) {
      return new Int8Array(Ke(ee), 0, ee)
    }

    function Oe(ee) {
      return new Int16Array(Ke(2 * ee), 0, ee)
    }

    function Re(ee) {
      return new Int32Array(Ke(4 * ee), 0, ee)
    }

    function ue(ee) {
      return new Float32Array(Ke(4 * ee), 0, ee)
    }

    function Ze(ee) {
      return new Float64Array(Ke(8 * ee), 0, ee)
    }

    function Se(ee) {
      return Ne ? new Uint8ClampedArray(Ke(ee), 0, ee) : ke(ee)
    }

    function re(ee) {
      return new DataView(Ke(ee), 0, ee)
    }
    Me.free = function(ee) {
      if (Ee(ee)) ge[Be.log2(ee.length)].push(ee);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(ee) && (ee = ee.buffer), !ee) return;
        var Me = ee.length || ee.byteLength,
          Pe = 0 | Be.log2(Me);
        Fe[Pe].push(ee)
      }
    }, Me.freeUint8 = Me.freeUint16 = Me.freeUint32 = Me.freeInt8 = Me.freeInt16 = Me.freeInt32 = Me.freeFloat32 = Me.freeFloat = Me.freeFloat64 = Me.freeDouble = Me.freeUint8Clamped = Me.freeDataView = function(ee) {
      Ue(ee.buffer)
    }, Me.freeArrayBuffer = Ue, Me.freeBuffer = function(ee) {
      ge[Be.log2(ee.length)].push(ee)
    }, Me.malloc = function(ee, Me) {
      if (void 0 === Me || "arraybuffer" === Me) return Ke(ee);
      switch (Me) {
        case "uint8":
          return ke(ee);
        case "uint16":
          return ie(ee);
        case "uint32":
          return de(ee);
        case "int8":
          return me(ee);
        case "int16":
          return Oe(ee);
        case "int32":
          return Re(ee);
        case "float":
        case "float32":
          return ue(ee);
        case "double":
        case "float64":
          return Ze(ee);
        case "uint8_clamped":
          return Se(ee);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return re(ee);
        default:
          return null
      }
      return null
    }, Me.mallocArrayBuffer = Ke, Me.mallocUint8 = ke, Me.mallocUint16 = ie, Me.mallocUint32 = de, Me.mallocInt8 = me, Me.mallocInt16 = Oe, Me.mallocInt32 = Re, Me.mallocFloat32 = Me.mallocFloat = ue, Me.mallocFloat64 = Me.mallocDouble = Ze, Me.mallocUint8Clamped = Se, Me.mallocDataView = re, Me.clearCache = function() {
      for (var ee = 0; ee < 32; ++ee) Qe.UINT8[ee].length = 0, Qe.UINT16[ee].length = 0, Qe.UINT32[ee].length = 0, Qe.INT8[ee].length = 0, Qe.INT16[ee].length = 0, Qe.INT32[ee].length = 0, Qe.FLOAT[ee].length = 0, Qe.DOUBLE[ee].length = 0, Qe.UINT8C[ee].length = 0, Fe[ee].length = 0, ge[ee].length = 0
    }
  },
  40808: (ee, Me) => {
    function Pe(ee) {
      var Me = 32;
      return (ee &= -ee) && Me--, 65535 & ee && (Me -= 16), 16711935 & ee && (Me -= 8), 252645135 & ee && (Me -= 4), 858993459 & ee && (Me -= 2), 1431655765 & ee && (Me -= 1), Me
    }
    Me.INT_BITS = 32, Me.INT_MAX = 2147483647, Me.INT_MIN = -1 << 31, Me.sign = function(ee) {
      return (ee > 0) - (ee < 0)
    }, Me.abs = function(ee) {
      var Me = ee >> 31;
      return (ee ^ Me) - Me
    }, Me.min = function(ee, Me) {
      return Me ^ (ee ^ Me) & -(ee < Me)
    }, Me.max = function(ee, Me) {
      return ee ^ (ee ^ Me) & -(ee < Me)
    }, Me.isPow2 = function(ee) {
      return !(ee & ee - 1) && !!ee
    }, Me.log2 = function(ee) {
      var Me, Pe;
      return Me = (ee > 65535) << 4, Me |= Pe = ((ee >>>= Me) > 255) << 3, Me |= Pe = ((ee >>>= Pe) > 15) << 2, (Me |= Pe = ((ee >>>= Pe) > 3) << 1) | (ee >>>= Pe) >> 1
    }, Me.log10 = function(ee) {
      return ee >= 1e9 ? 9 : ee >= 1e8 ? 8 : ee >= 1e7 ? 7 : ee >= 1e6 ? 6 : ee >= 1e5 ? 5 : ee >= 1e4 ? 4 : ee >= 1e3 ? 3 : ee >= 100 ? 2 : ee >= 10 ? 1 : 0
    }, Me.popCount = function(ee) {
      return 16843009 * ((ee = (858993459 & (ee -= ee >>> 1 & 1431655765)) + (ee >>> 2 & 858993459)) + (ee >>> 4) & 252645135) >>> 24
    }, Me.countTrailingZeros = Pe, Me.nextPow2 = function(ee) {
      return ee += 0 === ee, --ee, ee |= ee >>> 1, ee |= ee >>> 2, ee |= ee >>> 4, ee |= ee >>> 8, (ee |= ee >>> 16) + 1
    }, Me.prevPow2 = function(ee) {
      return ee |= ee >>> 1, ee |= ee >>> 2, ee |= ee >>> 4, ee |= ee >>> 8, (ee |= ee >>> 16) - (ee >>> 1)
    }, Me.parity = function(ee) {
      return ee ^= ee >>> 16, ee ^= ee >>> 8, ee ^= ee >>> 4, 27030 >>> (ee &= 15) & 1
    };
    var Be = new Array(256);
    ! function(ee) {
      for (var Me = 0; Me < 256; ++Me) {
        var Pe = Me,
          Be = Me,
          fe = 7;
        for (Pe >>>= 1; Pe; Pe >>>= 1) Be <<= 1, Be |= 1 & Pe, --fe;
        ee[Me] = Be << fe & 255
      }
    }(Be), Me.reverse = function(ee) {
      return Be[255 & ee] << 24 | Be[ee >>> 8 & 255] << 16 | Be[ee >>> 16 & 255] << 8 | Be[ee >>> 24 & 255]
    }, Me.interleave2 = function(ee, Me) {
      return (ee = 1431655765 & ((ee = 858993459 & ((ee = 252645135 & ((ee = 16711935 & ((ee &= 65535) | ee << 8)) | ee << 4)) | ee << 2)) | ee << 1)) | (Me = 1431655765 & ((Me = 858993459 & ((Me = 252645135 & ((Me = 16711935 & ((Me &= 65535) | Me << 8)) | Me << 4)) | Me << 2)) | Me << 1)) << 1
    }, Me.deinterleave2 = function(ee, Me) {
      return (ee = 65535 & ((ee = 16711935 & ((ee = 252645135 & ((ee = 858993459 & ((ee = ee >>> Me & 1431655765) | ee >>> 1)) | ee >>> 2)) | ee >>> 4)) | ee >>> 16)) << 16 >> 16
    }, Me.interleave3 = function(ee, Me, Pe) {
      return ee = 1227133513 & ((ee = 3272356035 & ((ee = 251719695 & ((ee = 4278190335 & ((ee &= 1023) | ee << 16)) | ee << 8)) | ee << 4)) | ee << 2), (ee |= (Me = 1227133513 & ((Me = 3272356035 & ((Me = 251719695 & ((Me = 4278190335 & ((Me &= 1023) | Me << 16)) | Me << 8)) | Me << 4)) | Me << 2)) << 1) | (Pe = 1227133513 & ((Pe = 3272356035 & ((Pe = 251719695 & ((Pe = 4278190335 & ((Pe &= 1023) | Pe << 16)) | Pe << 8)) | Pe << 4)) | Pe << 2)) << 2
    }, Me.deinterleave3 = function(ee, Me) {
      return (ee = 1023 & ((ee = 4278190335 & ((ee = 251719695 & ((ee = 3272356035 & ((ee = ee >>> Me & 1227133513) | ee >>> 2)) | ee >>> 4)) | ee >>> 8)) | ee >>> 16)) << 22 >> 22
    }, Me.nextCombination = function(ee) {
      var Me = ee | ee - 1;
      return Me + 1 | (~Me & -~Me) - 1 >>> Pe(ee) + 1
    }
  },
  40801: (ee, Me, Pe) => {
    ee.exports = function(ee, Me, Pe) {
      switch (arguments.length) {
        case 1:
          return Be = [], ge(fe = ee, fe, Ue, !0), Be;
        case 2:
          return "function" === typeof Me ? ge(ee, ee, Me, !0) : function(ee, Me) {
            return Be = [], ge(ee, Me, Ue, !1), Be
          }(ee, Me);
        case 3:
          return ge(ee, Me, Pe, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var fe
    };
    var Be, fe = Pe(40803),
      Ee = Pe(40822),
      Ne = Pe(40836);

    function Qe(ee, Me) {
      for (var Pe = 0; Pe < ee; ++Pe)
        if (!(Me[Pe] <= Me[Pe + ee])) return !0;
      return !1
    }

    function Fe(ee, Me, Pe, Be) {
      for (var fe = 0, Ee = 0, Ne = 0, Fe = ee.length; Ne < Fe; ++Ne) {
        var ge = ee[Ne];
        if (!Qe(Me, ge)) {
          for (var Ue = 0; Ue < 2 * Me; ++Ue) Pe[fe++] = ge[Ue];
          Be[Ee++] = Ne
        }
      }
      return Ee
    }

    function ge(ee, Me, Pe, Be) {
      var Qe = ee.length,
        ge = Me.length;
      if (!(Qe <= 0 || ge <= 0)) {
        var Ue = ee[0].length >>> 1;
        if (!(Ue <= 0)) {
          var Ke, ke = fe.mallocDouble(2 * Ue * Qe),
            ie = fe.mallocInt32(Qe);
          if ((Qe = Fe(ee, Ue, ke, ie)) > 0) {
            if (1 === Ue && Be) Ee.init(Qe), Ke = Ee.sweepComplete(Ue, Pe, 0, Qe, ke, ie, 0, Qe, ke, ie);
            else {
              var de = fe.mallocDouble(2 * Ue * ge),
                me = fe.mallocInt32(ge);
              (ge = Fe(Me, Ue, de, me)) > 0 && (Ee.init(Qe + ge), Ke = 1 === Ue ? Ee.sweepBipartite(Ue, Pe, 0, Qe, ke, ie, 0, ge, de, me) : Ne(Ue, Pe, Be, Qe, ke, ie, ge, de, me), fe.free(de), fe.free(me))
            }
            fe.free(ke), fe.free(ie)
          }
          return Ke
        }
      }
    }

    function Ue(ee, Me) {
      Be.push([ee, Me])
    }
  },
  40843: (ee, Me) => {
    var Pe = "d",
      Be = "ax",
      fe = "fp",
      Ee = "es",
      Ne = "rs",
      Qe = "re",
      Fe = "rb",
      ge = "bs",
      Ue = "be",
      Ke = "bb",
      ke = [Pe, Be, "vv", Ne, Qe, Fe, "ri", ge, Ue, Ke, "bi"];

    function ie(ee) {
      var Me = "bruteForce" + (ee ? "Full" : "Partial"),
        Be = [],
        Ne = ke.slice();
      ee || Ne.splice(3, 0, fe);
      var Qe = ["function " + Me + "(" + Ne.join() + "){"];

      function Fe(Me, fe) {
        var Ne = function(ee, Me, Be) {
          var fe = "bruteForce" + (ee ? "Red" : "Blue") + (Me ? "Flip" : "") + (Be ? "Full" : ""),
            Ne = ["function ", fe, "(", ke.join(), "){", "var ", Ee, "=2*", Pe, ";"],
            Qe = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            Fe = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (Be ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return ee ? Ne.push(Qe, "Q", ":", Fe) : Ne.push(Fe, "Q", ":", Qe), Be ? Ne.push("if(y1<x0||x1<y0)continue;") : Me ? Ne.push("if(y0<=x0||x1<y0)continue;") : Ne.push("if(y0<x0||x1<y0)continue;"), Ne.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), Me ? Ne.push("yi,xi") : Ne.push("xi,yi"), Ne.push(");if(rv!==void 0)return rv;}}}"), {
            name: fe,
            code: Ne.join("")
          }
        }(Me, fe, ee);
        Be.push(Ne.code), Qe.push("return " + Ne.name + "(" + ke.join() + ");")
      }
      Qe.push("if(re-rs>be-bs){"), ee ? (Fe(!0, !1), Qe.push("}else{"), Fe(!1, !1)) : (Qe.push("if(fp){"), Fe(!0, !0), Qe.push("}else{"), Fe(!0, !1), Qe.push("}}else{if(fp){"), Fe(!1, !0), Qe.push("}else{"), Fe(!1, !1), Qe.push("}")), Qe.push("}}return " + Me);
      var ge = Be.join("") + Qe.join("");
      return new Function(ge)()
    }
    Me.partial = ie(!1), Me.full = ie(!0)
  },
  40836: (ee, Me, Pe) => {
    ee.exports = function(ee, Me, Pe, Ee, Ue, Ae, ae, oe, we) {
      ! function(ee, Me) {
        var Pe = 8 * fe.log2(Me + 1) * (ee + 1) | 0,
          Ee = fe.nextPow2(Se * Pe);
        Ie.length < Ee && (Be.free(Ie), Ie = Be.mallocInt32(Ee));
        var Ne = fe.nextPow2(re * Pe);
        De.length < Ne && (Be.free(De), De = Be.mallocDouble(Ne))
      }(ee, Ee + ae);
      var Je, Xe = 0,
        le = 2 * ee;
      be(Xe++, 0, 0, Ee, 0, ae, Pe ? 16 : 0, -1 / 0, 1 / 0), Pe || be(Xe++, 0, 0, ae, 0, Ee, 1, -1 / 0, 1 / 0);
      for (; Xe > 0;) {
        var Ge = (Xe -= 1) * Se,
          Ve = Ie[Ge],
          ye = Ie[Ge + 1],
          Le = Ie[Ge + 2],
          Ce = Ie[Ge + 3],
          We = Ie[Ge + 4],
          Ye = Ie[Ge + 5],
          Te = Xe * re,
          xe = De[Te],
          He = De[Te + 1],
          qe = 1 & Ye,
          ze = !!(16 & Ye),
          pe = Ue,
          ce = Ae,
          je = oe,
          se = we;
        if (qe && (pe = oe, ce = we, je = Ue, se = Ae), !(2 & Ye && ye >= (Le = Oe(ee, Ve, ye, Le, pe, ce, He))) && !(4 & Ye && (ye = Re(ee, Ve, ye, Le, pe, ce, xe)) >= Le)) {
          var he = Le - ye,
            te = We - Ce;
          if (ze) {
            if (ee * he * (he + te) < ie) {
              if (void 0 !== (Je = Fe.scanComplete(ee, Ve, Me, ye, Le, pe, ce, Ce, We, je, se))) return Je;
              continue
            }
          } else {
            if (ee * Math.min(he, te) < Ke) {
              if (void 0 !== (Je = Ne(ee, Ve, Me, qe, ye, Le, pe, ce, Ce, We, je, se))) return Je;
              continue
            }
            if (ee * he * te < ke) {
              if (void 0 !== (Je = Fe.scanBipartite(ee, Ve, Me, qe, ye, Le, pe, ce, Ce, We, je, se))) return Je;
              continue
            }
          }
          var eM = de(ee, Ve, ye, Le, pe, ce, xe, He);
          if (ye < eM)
            if (ee * (eM - ye) < Ke) {
              if (void 0 !== (Je = Qe(ee, Ve + 1, Me, ye, eM, pe, ce, Ce, We, je, se))) return Je
            } else if (Ve === ee - 2) {
            if (void 0 !== (Je = qe ? Fe.sweepBipartite(ee, Me, Ce, We, je, se, ye, eM, pe, ce) : Fe.sweepBipartite(ee, Me, ye, eM, pe, ce, Ce, We, je, se))) return Je
          } else be(Xe++, Ve + 1, ye, eM, Ce, We, qe, -1 / 0, 1 / 0), be(Xe++, Ve + 1, Ce, We, ye, eM, 1 ^ qe, -1 / 0, 1 / 0);
          if (eM < Le) {
            var MM = ge(ee, Ve, Ce, We, je, se),
              PM = je[le * MM + Ve],
              BM = me(ee, Ve, MM, We, je, se, PM);
            if (BM < We && be(Xe++, Ve, eM, Le, BM, We, (4 | qe) + (ze ? 16 : 0), PM, He), Ce < MM && be(Xe++, Ve, eM, Le, Ce, MM, (2 | qe) + (ze ? 16 : 0), xe, PM), MM + 1 === BM) {
              if (void 0 !== (Je = ze ? ne(ee, Ve, Me, eM, Le, pe, ce, MM, je, se[MM]) : ve(ee, Ve, Me, qe, eM, Le, pe, ce, MM, je, se[MM]))) return Je
            } else if (MM < BM) {
              var fM;
              if (ze) {
                if (eM < (fM = ue(ee, Ve, eM, Le, pe, ce, PM))) {
                  var EM = me(ee, Ve, eM, fM, pe, ce, PM);
                  if (Ve === ee - 2) {
                    if (eM < EM && void 0 !== (Je = Fe.sweepComplete(ee, Me, eM, EM, pe, ce, MM, BM, je, se))) return Je;
                    if (EM < fM && void 0 !== (Je = Fe.sweepBipartite(ee, Me, EM, fM, pe, ce, MM, BM, je, se))) return Je
                  } else eM < EM && be(Xe++, Ve + 1, eM, EM, MM, BM, 16, -1 / 0, 1 / 0), EM < fM && (be(Xe++, Ve + 1, EM, fM, MM, BM, 0, -1 / 0, 1 / 0), be(Xe++, Ve + 1, MM, BM, EM, fM, 1, -1 / 0, 1 / 0))
                }
              } else eM < (fM = qe ? Ze(ee, Ve, eM, Le, pe, ce, PM) : ue(ee, Ve, eM, Le, pe, ce, PM)) && (Ve === ee - 2 ? Je = qe ? Fe.sweepBipartite(ee, Me, MM, BM, je, se, eM, fM, pe, ce) : Fe.sweepBipartite(ee, Me, eM, fM, pe, ce, MM, BM, je, se) : (be(Xe++, Ve + 1, eM, fM, MM, BM, qe, -1 / 0, 1 / 0), be(Xe++, Ve + 1, MM, BM, eM, fM, 1 ^ qe, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var Be = Pe(40803),
      fe = Pe(40808),
      Ee = Pe(40843),
      Ne = Ee.partial,
      Qe = Ee.full,
      Fe = Pe(40822),
      ge = Pe(40850),
      Ue = Pe(40856),
      Ke = 128,
      ke = 1 << 22,
      ie = 1 << 22,
      de = Ue("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      me = Ue("lo===p0", ["p0"]),
      Oe = Ue("lo<p0", ["p0"]),
      Re = Ue("hi<=p0", ["p0"]),
      ue = Ue("lo<=p0&&p0<=hi", ["p0"]),
      Ze = Ue("lo<p0&&p0<=hi", ["p0"]),
      Se = 6,
      re = 2,
      Ie = Be.mallocInt32(1024),
      De = Be.mallocDouble(1024);

    function be(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
      var ge = Se * ee;
      Ie[ge] = Me, Ie[ge + 1] = Pe, Ie[ge + 2] = Be, Ie[ge + 3] = fe, Ie[ge + 4] = Ee, Ie[ge + 5] = Ne;
      var Ue = re * ee;
      De[Ue] = Qe, De[Ue + 1] = Fe
    }

    function ve(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue) {
      var Ke = 2 * ee,
        ke = Fe * Ke,
        ie = ge[ke + Me];
      ee: for (var de = fe, me = fe * Ke; de < Ee; ++de, me += Ke) {
        var Oe = Ne[me + Me],
          Re = Ne[me + Me + ee];
        if (!(ie < Oe || Re < ie) && (!Be || ie !== Oe)) {
          for (var ue, Ze = Qe[de], Se = Me + 1; Se < ee; ++Se) {
            Oe = Ne[me + Se], Re = Ne[me + Se + ee];
            var re = ge[ke + Se],
              Ie = ge[ke + Se + ee];
            if (Re < re || Ie < Oe) continue ee
          }
          if (void 0 !== (ue = Be ? Pe(Ue, Ze) : Pe(Ze, Ue))) return ue
        }
      }
    }

    function ne(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge) {
      var Ue = 2 * ee,
        Ke = Qe * Ue,
        ke = Fe[Ke + Me];
      ee: for (var ie = Be, de = Be * Ue; ie < fe; ++ie, de += Ue) {
        var me = Ne[ie];
        if (me !== ge) {
          var Oe = Ee[de + Me],
            Re = Ee[de + Me + ee];
          if (!(ke < Oe || Re < ke)) {
            for (var ue = Me + 1; ue < ee; ++ue) {
              Oe = Ee[de + ue], Re = Ee[de + ue + ee];
              var Ze = Fe[Ke + ue],
                Se = Fe[Ke + ue + ee];
              if (Re < Ze || Se < Oe) continue ee
            }
            var re = Pe(me, ge);
            if (void 0 !== re) return re
          }
        }
      }
    }
  },
  40850: (ee, Me, Pe) => {
    ee.exports = function(ee, Me, Pe, Ne, Qe, Fe) {
      if (Ne <= Pe + 1) return Pe;
      var ge = Pe,
        Ue = Ne,
        Ke = Ne + Pe >>> 1,
        ke = 2 * ee,
        ie = Ke,
        de = Qe[ke * Ke + Me];
      for (; ge < Ue;) {
        if (Ue - ge < fe) {
          Ee(ee, Me, ge, Ue, Qe, Fe), de = Qe[ke * Ke + Me];
          break
        }
        var me = Ue - ge,
          Oe = Math.random() * me + ge | 0,
          Re = Qe[ke * Oe + Me],
          ue = Math.random() * me + ge | 0,
          Ze = Qe[ke * ue + Me],
          Se = Math.random() * me + ge | 0,
          re = Qe[ke * Se + Me];
        Re <= Ze ? re >= Ze ? (ie = ue, de = Ze) : Re >= re ? (ie = Oe, de = Re) : (ie = Se, de = re) : Ze >= re ? (ie = ue, de = Ze) : re >= Re ? (ie = Oe, de = Re) : (ie = Se, de = re);
        for (var Ie = ke * (Ue - 1), De = ke * ie, be = 0; be < ke; ++be, ++Ie, ++De) {
          var ve = Qe[Ie];
          Qe[Ie] = Qe[De], Qe[De] = ve
        }
        var ne = Fe[Ue - 1];
        Fe[Ue - 1] = Fe[ie], Fe[ie] = ne;
        for (Ie = ke * (Ue - 1), De = ke * (ie = Be(ee, Me, ge, Ue - 1, Qe, Fe, de)), be = 0; be < ke; ++be, ++Ie, ++De) {
          ve = Qe[Ie];
          Qe[Ie] = Qe[De], Qe[De] = ve
        }
        ne = Fe[Ue - 1];
        if (Fe[Ue - 1] = Fe[ie], Fe[ie] = ne, Ke < ie) {
          for (Ue = ie - 1; ge < Ue && Qe[ke * (Ue - 1) + Me] === de;) Ue -= 1;
          Ue += 1
        } else {
          if (!(ie < Ke)) break;
          for (ge = ie + 1; ge < Ue && Qe[ke * ge + Me] === de;) ge += 1
        }
      }
      return Be(ee, Me, Pe, Ke, Qe, Fe, Qe[ke * Ke + Me])
    };
    var Be = Pe(40856)("lo<p0", ["p0"]),
      fe = 8;

    function Ee(ee, Me, Pe, Be, fe, Ee) {
      for (var Ne = 2 * ee, Qe = Ne * (Pe + 1) + Me, Fe = Pe + 1; Fe < Be; ++Fe, Qe += Ne)
        for (var ge = fe[Qe], Ue = Fe, Ke = Ne * (Fe - 1); Ue > Pe && fe[Ke + Me] > ge; --Ue, Ke -= Ne) {
          for (var ke = Ke, ie = Ke + Ne, de = 0; de < Ne; ++de, ++ke, ++ie) {
            var me = fe[ke];
            fe[ke] = fe[ie], fe[ie] = me
          }
          var Oe = Ee[Ue];
          Ee[Ue] = Ee[Ue - 1], Ee[Ue - 1] = Oe
        }
    }
  },
  40856: ee => {
    ee.exports = function(ee, Pe) {
      var Be = "abcdef".split("").concat(Pe),
        fe = [];
      ee.indexOf("lo") >= 0 && fe.push("lo=e[k+n]");
      ee.indexOf("hi") >= 0 && fe.push("hi=e[k+o]");
      return Be.push(Me.replace("_", fe.join()).replace("$", ee)), Function.apply(void 0, Be)
    };
    var Me = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  40830: ee => {
    ee.exports = function(ee, Be) {
      Be <= 4 * Me ? Pe(0, Be - 1, ee) : ge(0, Be - 1, ee)
    };
    var Me = 32;

    function Pe(ee, Me, Pe) {
      for (var Be = 2 * (ee + 1), fe = ee + 1; fe <= Me; ++fe) {
        for (var Ee = Pe[Be++], Ne = Pe[Be++], Qe = fe, Fe = Be - 2; Qe-- > ee;) {
          var ge = Pe[Fe - 2],
            Ue = Pe[Fe - 1];
          if (ge < Ee) break;
          if (ge === Ee && Ue < Ne) break;
          Pe[Fe] = ge, Pe[Fe + 1] = Ue, Fe -= 2
        }
        Pe[Fe] = Ee, Pe[Fe + 1] = Ne
      }
    }

    function Be(ee, Me, Pe) {
      Me *= 2;
      var Be = Pe[ee *= 2],
        fe = Pe[ee + 1];
      Pe[ee] = Pe[Me], Pe[ee + 1] = Pe[Me + 1], Pe[Me] = Be, Pe[Me + 1] = fe
    }

    function fe(ee, Me, Pe) {
      Me *= 2, Pe[ee *= 2] = Pe[Me], Pe[ee + 1] = Pe[Me + 1]
    }

    function Ee(ee, Me, Pe, Be) {
      Me *= 2, Pe *= 2;
      var fe = Be[ee *= 2],
        Ee = Be[ee + 1];
      Be[ee] = Be[Me], Be[ee + 1] = Be[Me + 1], Be[Me] = Be[Pe], Be[Me + 1] = Be[Pe + 1], Be[Pe] = fe, Be[Pe + 1] = Ee
    }

    function Ne(ee, Me, Pe, Be, fe) {
      Me *= 2, fe[ee *= 2] = fe[Me], fe[Me] = Pe, fe[ee + 1] = fe[Me + 1], fe[Me + 1] = Be
    }

    function Qe(ee, Me, Pe) {
      Me *= 2;
      var Be = Pe[ee *= 2],
        fe = Pe[Me];
      return !(Be < fe) && (Be !== fe || Pe[ee + 1] > Pe[Me + 1])
    }

    function Fe(ee, Me, Pe, Be) {
      var fe = Be[ee *= 2];
      return fe < Me || fe === Me && Be[ee + 1] < Pe
    }

    function ge(ee, Ue, Ke) {
      var ke = (Ue - ee + 1) / 6 | 0,
        ie = ee + ke,
        de = Ue - ke,
        me = ee + Ue >> 1,
        Oe = me - ke,
        Re = me + ke,
        ue = ie,
        Ze = Oe,
        Se = me,
        re = Re,
        Ie = de,
        De = ee + 1,
        be = Ue - 1,
        ve = 0;
      Qe(ue, Ze, Ke) && (ve = ue, ue = Ze, Ze = ve), Qe(re, Ie, Ke) && (ve = re, re = Ie, Ie = ve), Qe(ue, Se, Ke) && (ve = ue, ue = Se, Se = ve), Qe(Ze, Se, Ke) && (ve = Ze, Ze = Se, Se = ve), Qe(ue, re, Ke) && (ve = ue, ue = re, re = ve), Qe(Se, re, Ke) && (ve = Se, Se = re, re = ve), Qe(Ze, Ie, Ke) && (ve = Ze, Ze = Ie, Ie = ve), Qe(Ze, Se, Ke) && (ve = Ze, Ze = Se, Se = ve), Qe(re, Ie, Ke) && (ve = re, re = Ie, Ie = ve);
      for (var ne = Ke[2 * Ze], Ae = Ke[2 * Ze + 1], ae = Ke[2 * re], oe = Ke[2 * re + 1], we = 2 * ue, Je = 2 * Se, Xe = 2 * Ie, le = 2 * ie, Ge = 2 * me, Ve = 2 * de, ye = 0; ye < 2; ++ye) {
        var Le = Ke[we + ye],
          Ce = Ke[Je + ye],
          We = Ke[Xe + ye];
        Ke[le + ye] = Le, Ke[Ge + ye] = Ce, Ke[Ve + ye] = We
      }
      fe(Oe, ee, Ke), fe(Re, Ue, Ke);
      for (var Ye = De; Ye <= be; ++Ye)
        if (Fe(Ye, ne, Ae, Ke)) Ye !== De && Be(Ye, De, Ke), ++De;
        else if (!Fe(Ye, ae, oe, Ke))
        for (;;) {
          if (Fe(be, ae, oe, Ke)) {
            Fe(be, ne, Ae, Ke) ? (Ee(Ye, De, be, Ke), ++De, --be) : (Be(Ye, be, Ke), --be);
            break
          }
          if (--be < Ye) break
        }
      Ne(ee, De - 1, ne, Ae, Ke), Ne(Ue, be + 1, ae, oe, Ke), De - 2 - ee <= Me ? Pe(ee, De - 2, Ke) : ge(ee, De - 2, Ke), Ue - (be + 2) <= Me ? Pe(be + 2, Ue, Ke) : ge(be + 2, Ue, Ke), be - De <= Me ? Pe(De, be, Ke) : ge(De, be, Ke)
    }
  },
  40822: (ee, Me, Pe) => {
    ee.exports = {
      init: function(ee) {
        var Me = fe.nextPow2(ee);
        Fe.length < Me && (Be.free(Fe), Fe = Be.mallocInt32(Me));
        ge.length < Me && (Be.free(ge), ge = Be.mallocInt32(Me));
        Ue.length < Me && (Be.free(Ue), Ue = Be.mallocInt32(Me));
        Ke.length < Me && (Be.free(Ke), Ke = Be.mallocInt32(Me));
        ke.length < Me && (Be.free(ke), ke = Be.mallocInt32(Me));
        ie.length < Me && (Be.free(ie), ie = Be.mallocInt32(Me));
        var Pe = 8 * Me;
        de.length < Pe && (Be.free(de), de = Be.mallocDouble(Pe))
      },
      sweepBipartite: function(ee, Me, Pe, Be, fe, Qe, ke, ie, Re, ue) {
        for (var Ze = 0, Se = 2 * ee, re = ee - 1, Ie = Se - 1, De = Pe; De < Be; ++De) {
          var be = Qe[De],
            ve = Se * De;
          de[Ze++] = fe[ve + re], de[Ze++] = -(be + 1), de[Ze++] = fe[ve + Ie], de[Ze++] = be
        }
        for (De = ke; De < ie; ++De) {
          be = ue[De] + Ne;
          var ne = Se * De;
          de[Ze++] = Re[ne + re], de[Ze++] = -be, de[Ze++] = Re[ne + Ie], de[Ze++] = be
        }
        var Ae = Ze >>> 1;
        Ee(de, Ae);
        var ae = 0,
          oe = 0;
        for (De = 0; De < Ae; ++De) {
          var we = 0 | de[2 * De + 1];
          if (we >= Ne) me(Ue, Ke, oe--, we = we - Ne | 0);
          else if (we >= 0) me(Fe, ge, ae--, we);
          else if (we <= -Ne) {
            we = -we - Ne | 0;
            for (var Je = 0; Je < ae; ++Je) {
              if (void 0 !== (Xe = Me(Fe[Je], we))) return Xe
            }
            Oe(Ue, Ke, oe++, we)
          } else {
            we = -we - 1 | 0;
            for (Je = 0; Je < oe; ++Je) {
              var Xe;
              if (void 0 !== (Xe = Me(we, Ue[Je]))) return Xe
            }
            Oe(Fe, ge, ae++, we)
          }
        }
      },
      sweepComplete: function(ee, Me, Pe, Be, fe, Ne, Qe, Re, ue, Ze) {
        for (var Se = 0, re = 2 * ee, Ie = ee - 1, De = re - 1, be = Pe; be < Be; ++be) {
          var ve = Ne[be] + 1 << 1,
            ne = re * be;
          de[Se++] = fe[ne + Ie], de[Se++] = -ve, de[Se++] = fe[ne + De], de[Se++] = ve
        }
        for (be = Qe; be < Re; ++be) {
          ve = Ze[be] + 1 << 1;
          var Ae = re * be;
          de[Se++] = ue[Ae + Ie], de[Se++] = 1 | -ve, de[Se++] = ue[Ae + De], de[Se++] = 1 | ve
        }
        var ae = Se >>> 1;
        Ee(de, ae);
        var oe = 0,
          we = 0,
          Je = 0;
        for (be = 0; be < ae; ++be) {
          var Xe = 0 | de[2 * be + 1],
            le = 1 & Xe;
          if (be < ae - 1 && Xe >> 1 === de[2 * be + 3] >> 1 && (le = 2, be += 1), Xe < 0) {
            for (var Ge = -(Xe >> 1) - 1, Ve = 0; Ve < Je; ++Ve) {
              if (void 0 !== (ye = Me(ke[Ve], Ge))) return ye
            }
            if (0 !== le)
              for (Ve = 0; Ve < oe; ++Ve) {
                if (void 0 !== (ye = Me(Fe[Ve], Ge))) return ye
              }
            if (1 !== le)
              for (Ve = 0; Ve < we; ++Ve) {
                var ye;
                if (void 0 !== (ye = Me(Ue[Ve], Ge))) return ye
              }
            0 === le ? Oe(Fe, ge, oe++, Ge) : 1 === le ? Oe(Ue, Ke, we++, Ge) : 2 === le && Oe(ke, ie, Je++, Ge)
          } else {
            Ge = (Xe >> 1) - 1;
            0 === le ? me(Fe, ge, oe--, Ge) : 1 === le ? me(Ue, Ke, we--, Ge) : 2 === le && me(ke, ie, Je--, Ge)
          }
        }
      },
      scanBipartite: function(ee, Me, Pe, Be, fe, Qe, Ue, Ke, ke, ie, Re, ue) {
        var Ze = 0,
          Se = 2 * ee,
          re = Me,
          Ie = Me + ee,
          De = 1,
          be = 1;
        Be ? be = Ne : De = Ne;
        for (var ve = fe; ve < Qe; ++ve) {
          var ne = ve + De,
            Ae = Se * ve;
          de[Ze++] = Ue[Ae + re], de[Ze++] = -ne, de[Ze++] = Ue[Ae + Ie], de[Ze++] = ne
        }
        for (ve = ke; ve < ie; ++ve) {
          ne = ve + be;
          var ae = Se * ve;
          de[Ze++] = Re[ae + re], de[Ze++] = -ne
        }
        var oe = Ze >>> 1;
        Ee(de, oe);
        var we = 0;
        for (ve = 0; ve < oe; ++ve) {
          var Je = 0 | de[2 * ve + 1];
          if (Je < 0) {
            var Xe = !1;
            if ((ne = -Je) >= Ne ? (Xe = !Be, ne -= Ne) : (Xe = !!Be, ne -= 1), Xe) Oe(Fe, ge, we++, ne);
            else {
              var le = ue[ne],
                Ge = Se * ne,
                Ve = Re[Ge + Me + 1],
                ye = Re[Ge + Me + 1 + ee];
              ee: for (var Le = 0; Le < we; ++Le) {
                var Ce = Fe[Le],
                  We = Se * Ce;
                if (!(ye < Ue[We + Me + 1] || Ue[We + Me + 1 + ee] < Ve)) {
                  for (var Ye = Me + 2; Ye < ee; ++Ye)
                    if (Re[Ge + Ye + ee] < Ue[We + Ye] || Ue[We + Ye + ee] < Re[Ge + Ye]) continue ee;
                  var Te, xe = Ke[Ce];
                  if (void 0 !== (Te = Be ? Pe(le, xe) : Pe(xe, le))) return Te
                }
              }
            }
          } else me(Fe, ge, we--, Je - De)
        }
      },
      scanComplete: function(ee, Me, Pe, Be, fe, Qe, ge, Ue, Ke, ke, ie) {
        for (var me = 0, Oe = 2 * ee, Re = Me, ue = Me + ee, Ze = Be; Ze < fe; ++Ze) {
          var Se = Ze + Ne,
            re = Oe * Ze;
          de[me++] = Qe[re + Re], de[me++] = -Se, de[me++] = Qe[re + ue], de[me++] = Se
        }
        for (Ze = Ue; Ze < Ke; ++Ze) {
          Se = Ze + 1;
          var Ie = Oe * Ze;
          de[me++] = ke[Ie + Re], de[me++] = -Se
        }
        var De = me >>> 1;
        Ee(de, De);
        var be = 0;
        for (Ze = 0; Ze < De; ++Ze) {
          var ve = 0 | de[2 * Ze + 1];
          if (ve < 0) {
            if ((Se = -ve) >= Ne) Fe[be++] = Se - Ne;
            else {
              var ne = ie[Se -= 1],
                Ae = Oe * Se,
                ae = ke[Ae + Me + 1],
                oe = ke[Ae + Me + 1 + ee];
              ee: for (var we = 0; we < be; ++we) {
                var Je = Fe[we],
                  Xe = ge[Je];
                if (Xe === ne) break;
                var le = Oe * Je;
                if (!(oe < Qe[le + Me + 1] || Qe[le + Me + 1 + ee] < ae)) {
                  for (var Ge = Me + 2; Ge < ee; ++Ge)
                    if (ke[Ae + Ge + ee] < Qe[le + Ge] || Qe[le + Ge + ee] < ke[Ae + Ge]) continue ee;
                  var Ve = Pe(Xe, ne);
                  if (void 0 !== Ve) return Ve
                }
              }
            }
          } else {
            for (Se = ve - Ne, we = be - 1; we >= 0; --we)
              if (Fe[we] === Se) {
                for (Ge = we + 1; Ge < be; ++Ge) Fe[Ge - 1] = Fe[Ge];
                break
              }-- be
          }
        }
      }
    };
    var Be = Pe(40803),
      fe = Pe(40808),
      Ee = Pe(40830),
      Ne = 1 << 28,
      Qe = 1024,
      Fe = Be.mallocInt32(Qe),
      ge = Be.mallocInt32(Qe),
      Ue = Be.mallocInt32(Qe),
      Ke = Be.mallocInt32(Qe),
      ke = Be.mallocInt32(Qe),
      ie = Be.mallocInt32(Qe),
      de = Be.mallocDouble(8192);

    function me(ee, Me, Pe, Be) {
      var fe = Me[Be],
        Ee = ee[Pe - 1];
      ee[fe] = Ee, Me[Ee] = fe
    }

    function Oe(ee, Me, Pe, Be) {
      ee[Pe] = Be, Me[Be] = Pe
    }
  },
  40810: ee => {
    function Me(ee, Pe, Be) {
      var fe = 0 | ee[Be];
      if (fe <= 0) return [];
      var Ee, Ne = new Array(fe);
      if (Be === ee.length - 1)
        for (Ee = 0; Ee < fe; ++Ee) Ne[Ee] = Pe;
      else
        for (Ee = 0; Ee < fe; ++Ee) Ne[Ee] = Me(ee, Pe, Be + 1);
      return Ne
    }
    ee.exports = function(ee, Pe) {
      switch ("undefined" === typeof Pe && (Pe = 0), typeof ee) {
        case "number":
          if (ee > 0) return function(ee, Me) {
            var Pe, Be;
            for (Pe = new Array(ee), Be = 0; Be < ee; ++Be) Pe[Be] = Me;
            return Pe
          }(0 | ee, Pe);
          break;
        case "object":
          if ("number" === typeof ee.length) return Me(ee, Pe, 0)
      }
      return []
    }
  },
  40762: (ee, Me, Pe) => {
    ee.exports = function() {
      var ee = this;
      this.components = {}, this.comps = this.components;
      var Me = this.components,
        Pe = 1,
        fe = {},
        Ee = [],
        Ne = [],
        Qe = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function Fe(ee, Pe) {
        var Be = Me[Pe],
          Ee = fe[Pe],
          Ne = Ee.hash[ee];
        Ne && (Ee.remove(ee), Be.sL && (Be.multi ? (Ne.forEach((Me => {
          Me && Be.sL(ee, Me)
        })), Ne.length = 0) : Be.sL(ee, Ne)), Qe.removals.push(Ee), ge())
      }

      function ge() {
        Qe.timeout || (Qe.timeout = !0, setTimeout(Ue, 1))
      }

      function Ue() {
        Qe.timeout = !1, Ke()
      }

      function Ke() {
        Qe.multiComps.length && function(ee) {
          for (var Me = 0; Me < ee.length; Me++) {
            var {
              entID: Pe,
              data: Be
            } = ee[Me], fe = Be.hash[Pe];
            if (fe) {
              for (var Ee = 0; Ee < fe.length; Ee++) fe[Ee] || (fe.splice(Ee, 1), Ee--);
              0 === fe.length && (Be.remove(Pe), Qe.removals.push(Be))
            }
          }
          ee.length = 0
        }(Qe.multiComps), Qe.removals.length && function(ee) {
          for (var Me = 0; Me < ee.length; Me++) {
            ee[Me].flush()
          }
          ee.length = 0
        }(Qe.removals)
      }
      this.Jm = fe, this._systems = Ee, this._renderSystems = Ne, this.j_ = function(Me) {
        var Be = Pe++;
        return Array.isArray(Me) && Me.forEach((Me => ee.rY(Be, Me))), Be
      }, this.deleteEntity = function(Me) {
        return Object.keys(fe).forEach((ee => {
          fe[ee].hash[Me] && Fe(Me, ee)
        })), ee
      }, this.tBe = function(ee) {
        if (!ee) throw new Error("Missing component definition");
        var Pe = ee.name;
        if (!Pe) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof Pe) throw new Error("Component name must be a string.");
        if ("" === Pe) throw new Error("Component name must be a non-empty string.");
        if (fe[Pe]) throw new Error(`Component ${Pe} already exists.`);
        var Qe = {};
        return Qe.name = Pe, Qe.multi = !!ee.multi, Qe.order = isNaN(ee.order) ? 99 : ee.order, Qe.stateConstructor = ee.stateConstructor || null, Qe.state = ee.state || {}, Qe.gJ = ee.gJ || null, Qe.sL = ee.sL || null, Qe.system = ee.system || null, Qe.iJ = ee.iJ || null, Me[Pe] = Qe, fe[Pe] = new Be, fe[Pe]._pendingMultiCleanup = !1, fe[Pe]._multiCleanupIDs = Qe.multi ? [] : null, Qe.system && (Ee.push(Pe), Ee.sort(((ee, Pe) => Me[ee].order - Me[Pe].order))), Qe.iJ && (Ne.push(Pe), Ne.sort(((ee, Pe) => Me[ee].order - Me[Pe].order))), Pe
      }, this.overwriteComponent = function(ee, Pe) {
        var Be = Me[ee];
        if (!Be) throw new Error(`Unknown component: ${ee}`);
        if (!Pe) throw new Error("Missing component definition");
        if (Be.name !== Pe.name) throw new Error("Overwriting component must use the same name property.");
        var Qe = {};
        Qe.name = ee, Qe.multi = !!Pe.multi, Qe.order = isNaN(Pe.order) ? 99 : Pe.order, Qe.state = Pe.state || {}, Qe.gJ = Pe.gJ || null, Qe.sL = Pe.sL || null, Qe.system = Pe.system || null, Qe.iJ = Pe.iJ || null, Me[ee] = Qe, fe[ee]._pendingMultiCleanup = !1, fe[ee]._multiCleanupIDs = Qe.multi ? [] : null;
        var Fe = Ee.indexOf(ee);
        Qe.system && Fe < 0 && Ee.push(ee), !Qe.system && Fe >= 0 && Ee.splice(Fe, 1), Ee.sort(((ee, Pe) => Me[ee].order - Me[Pe].order));
        var ge = Ne.indexOf(ee);
        Qe.iJ && ge < 0 && Ne.push(ee), !Qe.iJ && ge >= 0 && Ne.splice(ge, 1), Ne.sort(((ee, Pe) => Me[ee].order - Me[Pe].order));
        var Ue = Qe.state;
        return this.mY(ee).forEach((ee => {
          for (var Me in Ue) Me in ee || (ee[Me] = Ue[Me]);
          Qe.gJ && Qe.gJ(ee.RY, ee)
        })), ee
      }, this.deleteComponent = function(Pe) {
        var Be = fe[Pe];
        if (!Be) throw new Error(`Unknown component: ${Pe}`);
        Be.flush(), Be.list.forEach((ee => {
          ee && Fe(ee.RY || ee[0].RY, Pe)
        }));
        var Qe = Ee.indexOf(Pe),
          ge = Ne.indexOf(Pe);
        return Qe > -1 && Ee.splice(Qe, 1), ge > -1 && Ne.splice(ge, 1), fe[Pe].dispose(), delete fe[Pe], delete Me[Pe], ee
      }, this.rY = function(ee, Pe, Be) {
        var Ee, Ne = Me[Pe],
          Qe = fe[Pe];
        if (!Qe) throw new Error(`Unknown component: ${Pe}.`);
        if (Qe.hash[ee] && !Ne.multi) throw new Error(`Entity ${ee} already has component: ${Pe}.`);
        if (Ne.stateConstructor) {
          if (!(Ee = new Ne.stateConstructor).hasOwnProperty("RY")) throw new Error(`Component ${Ne.name} stateConstructor type does not have property __id`);
          Object.assign(Ee, Ne.state, Be)
        } else Ee = {
          RY: ee,
          ...Ne.state,
          ...Be
        };
        if (Ee.RY = ee, Ne.multi) {
          var Fe = Qe.hash[ee];
          Fe || (Fe = [], Qe.add(ee, Fe)), Fe.push(Ee)
        } else Qe.add(ee, Ee);
        return Ne.gJ && Ne.gJ(ee, Ee), this
      }, this.hPe = function(ee, Me) {
        var Pe = fe[Me];
        if (!Pe) throw new Error(`Unknown component: ${Me}.`);
        return !!Pe.hash[ee]
      }, this.bY = function(Me, Pe) {
        if (!fe[Pe]) throw new Error(`Unknown component: ${Pe}.`);
        return Fe(Me, Pe), ee
      }, this.getState = function(ee, Me) {
        var Pe = fe[Me];
        if (!Pe) throw new Error(`Unknown component: ${Me}.`);
        return Pe.hash[ee]
      }, this.mY = function(ee) {
        var Me = fe[ee];
        if (!Me) throw new Error(`Unknown component: ${ee}.`);
        return Ke(), Me.list
      }, this.JBe = function(ee) {
        if (!fe[ee]) throw new Error(`Unknown component: ${ee}.`);
        var Me = fe[ee].hash;
        return ee => Me[ee]
      }, this.LBe = function(ee) {
        if (!fe[ee]) throw new Error(`Unknown component: ${ee}.`);
        var Me = fe[ee].hash;
        return ee => !!Me[ee]
      }, this.IK = function(Pe) {
        Ke();
        for (var Be = 0; Be < Ee.length; Be++) {
          var Ne = Ee[Be],
            Qe = Me[Ne],
            Fe = fe[Ne];
          Qe.system(Pe, Fe.list), Ke()
        }
        return ee
      }, this.render = function(Pe) {
        Ke();
        for (var Be = 0; Be < Ne.length; Be++) {
          var Ee = Ne[Be],
            Qe = Me[Ee],
            Fe = fe[Ee];
          Qe.iJ(Pe, Fe.list), Ke()
        }
        return ee
      }, this.removeMultiComponent = function(Pe, Be, Ee) {
        var Ne = Me[Be],
          Fe = fe[Be];
        if (!Fe) throw new Error(`Unknown component: ${Be}.`);
        if (!Ne.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(ee, Me, Pe, Be) {
          var fe = Pe.hash[ee];
          if (fe) {
            var Ee = fe[Be];
            Ee && (fe[Be] = null, Me.sL && Me.sL(ee, Ee), Qe.multiComps.push({
              entID: ee,
              data: Pe
            }), ge())
          }
        }(Pe, Ne, Fe, Ee), ee
      }
    };
    var Be = Pe(40766)
  },
  40766: ee => {
    function Me(ee, Me) {
      var Pe = ee._map[Me];
      if (delete ee.hash[Me], delete ee._map[Me], Pe === ee.list.length - 1) ee.list.pop(), ee._idList.pop();
      else {
        var Be = ee.list.pop();
        ee.list[Pe] = Be;
        var fe = ee._idList.pop();
        ee._idList[Pe] = fe, ee._map[fe] = Pe
      }
    }
    ee.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(ee, Me) {
        if ("number" === typeof this._map[ee]) {
          var Pe = this._map[ee];
          this.hash[ee] = Me, this.list[Pe] = Me, this._idList[Pe] = ee
        } else this._map[ee] = this.list.length, this.hash[ee] = Me, this.list.push(Me), this._idList.push(ee)
      }
      remove(ee) {
        var Me = this._map[ee];
        this.hash[ee] = null, this.list[Me] = null, this._pendingRemovals.push(ee)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var ee = 0; ee < this._pendingRemovals.length; ee++) {
          var Pe = this._pendingRemovals[ee];
          null === this.hash[Pe] && Me(this, Pe)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  40562: (ee, Me, Pe) => {
    ee = Pe.nmd(ee);
    var Be = "__lodash_hash_undefined__",
      fe = 9007199254740991,
      Ee = "[object Arguments]",
      Ne = "[object Boolean]",
      Qe = "[object Date]",
      Fe = "[object Function]",
      ge = "[object GeneratorFunction]",
      Ue = "[object Map]",
      Ke = "[object Number]",
      ke = "[object Object]",
      ie = "[object Promise]",
      de = "[object RegExp]",
      me = "[object Set]",
      Oe = "[object String]",
      Re = "[object Symbol]",
      ue = "[object WeakMap]",
      Ze = "[object ArrayBuffer]",
      Se = "[object DataView]",
      re = "[object Float32Array]",
      Ie = "[object Float64Array]",
      De = "[object Int8Array]",
      be = "[object Int16Array]",
      ve = "[object Int32Array]",
      ne = "[object Uint8Array]",
      Ae = "[object Uint8ClampedArray]",
      ae = "[object Uint16Array]",
      oe = "[object Uint32Array]",
      we = /\w*$/,
      Je = /^\[object .+?Constructor\]$/,
      Xe = /^(?:0|[1-9]\d*)$/,
      le = {};
    le[Ee] = le["[object Array]"] = le[Ze] = le[Se] = le[Ne] = le[Qe] = le[re] = le[Ie] = le[De] = le[be] = le[ve] = le[Ue] = le[Ke] = le[ke] = le[de] = le[me] = le[Oe] = le[Re] = le[ne] = le[Ae] = le[ae] = le[oe] = !0, le["[object Error]"] = le[Fe] = le[ue] = !1;
    var Ge = "object" == typeof Pe.g && Pe.g && Pe.g.Object === Object && Pe.g,
      Ve = "object" == typeof self && self && self.Object === Object && self,
      ye = Ge || Ve || Function("return this")(),
      Le = Me && !Me.nodeType && Me,
      Ce = Le && ee && !ee.nodeType && ee,
      We = Ce && Ce.exports === Le;

    function Ye(ee, Me) {
      return ee.set(Me[0], Me[1]), ee
    }

    function Te(ee, Me) {
      return ee.add(Me), ee
    }

    function xe(ee, Me, Pe, Be) {
      var fe = -1,
        Ee = ee ? ee.length : 0;
      for (Be && Ee && (Pe = ee[++fe]); ++fe < Ee;) Pe = Me(Pe, ee[fe], fe, ee);
      return Pe
    }

    function He(ee) {
      var Me = !1;
      if (null != ee && "function" != typeof ee.toString) try {
        Me = !!(ee + "")
      } catch (Pe) {}
      return Me
    }

    function qe(ee) {
      var Me = -1,
        Pe = Array(ee.size);
      return ee.forEach((function(ee, Be) {
        Pe[++Me] = [Be, ee]
      })), Pe
    }

    function ze(ee, Me) {
      return function(Pe) {
        return ee(Me(Pe))
      }
    }

    function pe(ee) {
      var Me = -1,
        Pe = Array(ee.size);
      return ee.forEach((function(ee) {
        Pe[++Me] = ee
      })), Pe
    }
    var ce = Array.prototype,
      je = Function.prototype,
      se = Object.prototype,
      he = ye["__core-js_shared__"],
      te = function() {
        var ee = /[^.]+$/.exec(he && he.keys && he.keys.IE_PROTO || "");
        return ee ? "Symbol(src)_1." + ee : ""
      }(),
      eM = je.toString,
      MM = se.hasOwnProperty,
      PM = se.toString,
      BM = RegExp("^" + eM.call(MM).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      fM = We ? ye.jU : void 0,
      EM = ye.Symbol,
      NM = ye.Uint8Array,
      QM = ze(Object.getPrototypeOf, Object),
      FM = Object.create,
      gM = se.propertyIsEnumerable,
      UM = ce.splice,
      KM = Object.getOwnPropertySymbols,
      kM = fM ? fM.isBuffer : void 0,
      iM = ze(Object.keys, Object),
      dM = WM(ye, "DataView"),
      mM = WM(ye, "Map"),
      OM = WM(ye, "Promise"),
      RM = WM(ye, "Set"),
      uM = WM(ye, "WeakMap"),
      ZM = WM(Object, "create"),
      SM = qM(dM),
      rM = qM(mM),
      IM = qM(OM),
      DM = qM(RM),
      bM = qM(uM),
      vM = EM ? EM.prototype : void 0,
      nM = vM ? vM.valueOf : void 0;

    function AM(ee) {
      var Me = -1,
        Pe = ee ? ee.length : 0;
      for (this.clear(); ++Me < Pe;) {
        var Be = ee[Me];
        this.set(Be[0], Be[1])
      }
    }

    function aM(ee) {
      var Me = -1,
        Pe = ee ? ee.length : 0;
      for (this.clear(); ++Me < Pe;) {
        var Be = ee[Me];
        this.set(Be[0], Be[1])
      }
    }

    function oM(ee) {
      var Me = -1,
        Pe = ee ? ee.length : 0;
      for (this.clear(); ++Me < Pe;) {
        var Be = ee[Me];
        this.set(Be[0], Be[1])
      }
    }

    function wM(ee) {
      this.__data__ = new aM(ee)
    }

    function JM(ee, Me) {
      var Pe = pM(ee) || function(ee) {
          return function(ee) {
            return function(ee) {
              return !!ee && "object" == typeof ee
            }(ee) && cM(ee)
          }(ee) && MM.call(ee, "callee") && (!gM.call(ee, "callee") || PM.call(ee) == Ee)
        }(ee) ? function(ee, Me) {
          for (var Pe = -1, Be = Array(ee); ++Pe < ee;) Be[Pe] = Me(Pe);
          return Be
        }(ee.length, String) : [],
        Be = Pe.length,
        fe = !!Be;
      for (var Ne in ee) !Me && !MM.call(ee, Ne) || fe && ("length" == Ne || xM(Ne, Be)) || Pe.push(Ne);
      return Pe
    }

    function XM(ee, Me, Pe) {
      var Be = ee[Me];
      MM.call(ee, Me) && zM(Be, Pe) && (void 0 !== Pe || Me in ee) || (ee[Me] = Pe)
    }

    function lM(ee, Me) {
      for (var Pe = ee.length; Pe--;)
        if (zM(ee[Pe][0], Me)) return Pe;
      return -1
    }

    function GM(ee, Me, Pe, Be, fe, ie, ue) {
      var Je;
      if (Be && (Je = ie ? Be(ee, fe, ie, ue) : Be(ee)), void 0 !== Je) return Je;
      if (!hM(ee)) return ee;
      var Xe = pM(ee);
      if (Xe) {
        if (Je = function(ee) {
            var Me = ee.length,
              Pe = ee.constructor(Me);
            Me && "string" == typeof ee[0] && MM.call(ee, "index") && (Pe.index = ee.index, Pe.input = ee.input);
            return Pe
          }(ee), !Me) return function(ee, Me) {
          var Pe = -1,
            Be = ee.length;
          Me || (Me = Array(Be));
          for (; ++Pe < Be;) Me[Pe] = ee[Pe];
          return Me
        }(ee, Je)
      } else {
        var Ge = TM(ee),
          Ve = Ge == Fe || Ge == ge;
        if (jM(ee)) return function(ee, Me) {
          if (Me) return ee.slice();
          var Pe = new ee.constructor(ee.length);
          return ee.copy(Pe), Pe
        }(ee, Me);
        if (Ge == ke || Ge == Ee || Ve && !ie) {
          if (He(ee)) return ie ? ee : {};
          if (Je = function(ee) {
              return "function" != typeof ee.constructor || HM(ee) ? {} : (Me = QM(ee), hM(Me) ? FM(Me) : {});
              var Me
            }(Ve ? {} : ee), !Me) return function(ee, Me) {
            return LM(ee, YM(ee), Me)
          }(ee, function(ee, Me) {
            return ee && LM(Me, tM(Me), ee)
          }(Je, ee))
        } else {
          if (!le[Ge]) return ie ? ee : {};
          Je = function(ee, Me, Pe, Be) {
            var fe = ee.constructor;
            switch (Me) {
              case Ze:
                return yM(ee);
              case Ne:
              case Qe:
                return new fe(+ee);
              case Se:
                return function(ee, Me) {
                  var Pe = Me ? yM(ee.buffer) : ee.buffer;
                  return new ee.constructor(Pe, ee.byteOffset, ee.byteLength)
                }(ee, Be);
              case re:
              case Ie:
              case De:
              case be:
              case ve:
              case ne:
              case Ae:
              case ae:
              case oe:
                return function(ee, Me) {
                  var Pe = Me ? yM(ee.buffer) : ee.buffer;
                  return new ee.constructor(Pe, ee.byteOffset, ee.length)
                }(ee, Be);
              case Ue:
                return function(ee, Me, Pe) {
                  var Be = Me ? Pe(qe(ee), !0) : qe(ee);
                  return xe(Be, Ye, new ee.constructor)
                }(ee, Be, Pe);
              case Ke:
              case Oe:
                return new fe(ee);
              case de:
                return function(ee) {
                  var Me = new ee.constructor(ee.source, we.exec(ee));
                  return Me.lastIndex = ee.lastIndex, Me
                }(ee);
              case me:
                return function(ee, Me, Pe) {
                  var Be = Me ? Pe(pe(ee), !0) : pe(ee);
                  return xe(Be, Te, new ee.constructor)
                }(ee, Be, Pe);
              case Re:
                return Ee = ee, nM ? Object(nM.call(Ee)) : {}
            }
            var Ee
          }(ee, Ge, GM, Me)
        }
      }
      ue || (ue = new wM);
      var ye = ue.get(ee);
      if (ye) return ye;
      if (ue.set(ee, Je), !Xe) var Le = Pe ? function(ee) {
        return function(ee, Me, Pe) {
          var Be = Me(ee);
          return pM(ee) ? Be : function(ee, Me) {
            for (var Pe = -1, Be = Me.length, fe = ee.length; ++Pe < Be;) ee[fe + Pe] = Me[Pe];
            return ee
          }(Be, Pe(ee))
        }(ee, tM, YM)
      }(ee) : tM(ee);
      return function(ee, Me) {
        for (var Pe = -1, Be = ee ? ee.length : 0; ++Pe < Be && !1 !== Me(ee[Pe], Pe, ee););
      }(Le || ee, (function(fe, Ee) {
        Le && (fe = ee[Ee = fe]), XM(Je, Ee, GM(fe, Me, Pe, Be, Ee, ee, ue))
      })), Je
    }

    function VM(ee) {
      return !(!hM(ee) || (Me = ee, te && te in Me)) && (sM(ee) || He(ee) ? BM : Je).test(qM(ee));
      var Me
    }

    function yM(ee) {
      var Me = new ee.constructor(ee.byteLength);
      return new NM(Me).set(new NM(ee)), Me
    }

    function LM(ee, Me, Pe, Be) {
      Pe || (Pe = {});
      for (var fe = -1, Ee = Me.length; ++fe < Ee;) {
        var Ne = Me[fe],
          Qe = Be ? Be(Pe[Ne], ee[Ne], Ne, Pe, ee) : void 0;
        XM(Pe, Ne, void 0 === Qe ? ee[Ne] : Qe)
      }
      return Pe
    }

    function CM(ee, Me) {
      var Pe = ee.__data__;
      return function(ee) {
        var Me = typeof ee;
        return "string" == Me || "number" == Me || "symbol" == Me || "boolean" == Me ? "__proto__" !== ee : null === ee
      }(Me) ? Pe["string" == typeof Me ? "string" : "hash"] : Pe.map
    }

    function WM(ee, Me) {
      var Pe = function(ee, Me) {
        return null == ee ? void 0 : ee[Me]
      }(ee, Me);
      return VM(Pe) ? Pe : void 0
    }
    AM.prototype.clear = function() {
      this.__data__ = ZM ? ZM(null) : {}
    }, AM.prototype.delete = function(ee) {
      return this.has(ee) && delete this.__data__[ee]
    }, AM.prototype.get = function(ee) {
      var Me = this.__data__;
      if (ZM) {
        var Pe = Me[ee];
        return Pe === Be ? void 0 : Pe
      }
      return MM.call(Me, ee) ? Me[ee] : void 0
    }, AM.prototype.has = function(ee) {
      var Me = this.__data__;
      return ZM ? void 0 !== Me[ee] : MM.call(Me, ee)
    }, AM.prototype.set = function(ee, Me) {
      return this.__data__[ee] = ZM && void 0 === Me ? Be : Me, this
    }, aM.prototype.clear = function() {
      this.__data__ = []
    }, aM.prototype.delete = function(ee) {
      var Me = this.__data__,
        Pe = lM(Me, ee);
      return !(Pe < 0) && (Pe == Me.length - 1 ? Me.pop() : UM.call(Me, Pe, 1), !0)
    }, aM.prototype.get = function(ee) {
      var Me = this.__data__,
        Pe = lM(Me, ee);
      return Pe < 0 ? void 0 : Me[Pe][1]
    }, aM.prototype.has = function(ee) {
      return lM(this.__data__, ee) > -1
    }, aM.prototype.set = function(ee, Me) {
      var Pe = this.__data__,
        Be = lM(Pe, ee);
      return Be < 0 ? Pe.push([ee, Me]) : Pe[Be][1] = Me, this
    }, oM.prototype.clear = function() {
      this.__data__ = {
        hash: new AM,
        map: new(mM || aM),
        string: new AM
      }
    }, oM.prototype.delete = function(ee) {
      return CM(this, ee).delete(ee)
    }, oM.prototype.get = function(ee) {
      return CM(this, ee).get(ee)
    }, oM.prototype.has = function(ee) {
      return CM(this, ee).has(ee)
    }, oM.prototype.set = function(ee, Me) {
      return CM(this, ee).set(ee, Me), this
    }, wM.prototype.clear = function() {
      this.__data__ = new aM
    }, wM.prototype.delete = function(ee) {
      return this.__data__.delete(ee)
    }, wM.prototype.get = function(ee) {
      return this.__data__.get(ee)
    }, wM.prototype.has = function(ee) {
      return this.__data__.has(ee)
    }, wM.prototype.set = function(ee, Me) {
      var Pe = this.__data__;
      if (Pe instanceof aM) {
        var Be = Pe.__data__;
        if (!mM || Be.length < 199) return Be.push([ee, Me]), this;
        Pe = this.__data__ = new oM(Be)
      }
      return Pe.set(ee, Me), this
    };
    var YM = KM ? ze(KM, Object) : function() {
        return []
      },
      TM = function(ee) {
        return PM.call(ee)
      };

    function xM(ee, Me) {
      return !!(Me = null == Me ? fe : Me) && ("number" == typeof ee || Xe.test(ee)) && ee > -1 && ee % 1 == 0 && ee < Me
    }

    function HM(ee) {
      var Me = ee && ee.constructor;
      return ee === ("function" == typeof Me && Me.prototype || se)
    }

    function qM(ee) {
      if (null != ee) {
        try {
          return eM.call(ee)
        } catch (Me) {}
        try {
          return ee + ""
        } catch (Me) {}
      }
      return ""
    }

    function zM(ee, Me) {
      return ee === Me || ee !== ee && Me !== Me
    }(dM && TM(new dM(new ArrayBuffer(1))) != Se || mM && TM(new mM) != Ue || OM && TM(OM.resolve()) != ie || RM && TM(new RM) != me || uM && TM(new uM) != ue) && (TM = function(ee) {
      var Me = PM.call(ee),
        Pe = Me == ke ? ee.constructor : void 0,
        Be = Pe ? qM(Pe) : void 0;
      if (Be) switch (Be) {
        case SM:
          return Se;
        case rM:
          return Ue;
        case IM:
          return ie;
        case DM:
          return me;
        case bM:
          return ue
      }
      return Me
    });
    var pM = Array.isArray;

    function cM(ee) {
      return null != ee && function(ee) {
        return "number" == typeof ee && ee > -1 && ee % 1 == 0 && ee <= fe
      }(ee.length) && !sM(ee)
    }
    var jM = kM || function() {
      return !1
    };

    function sM(ee) {
      var Me = hM(ee) ? PM.call(ee) : "";
      return Me == Fe || Me == ge
    }

    function hM(ee) {
      var Me = typeof ee;
      return !!ee && ("object" == Me || "function" == Me)
    }

    function tM(ee) {
      return cM(ee) ? JM(ee) : function(ee) {
        if (!HM(ee)) return iM(ee);
        var Me = [];
        for (var Pe in Object(ee)) MM.call(ee, Pe) && "constructor" != Pe && Me.push(Pe);
        return Me
      }(ee)
    }
    ee.exports = function(ee) {
      return GM(ee, !0, !0)
    }
  },
  40997: ee => {
    function Me(ee, Me, Pe) {
      for (var Be = ee.length, fe = -1 / 0, Ee = 1 / 0, Ne = 0; Ne < Be; Ne++) {
        var Qe = (Pe[0][Ne] - ee[Ne]) / Me[Ne],
          Fe = (Pe[1][Ne] - ee[Ne]) / Me[Ne];
        if (Qe > Fe) {
          var ge = Qe;
          Qe = Fe, Fe = ge
        }
        if (Fe < fe || Qe > Ee) return 1 / 0;
        Qe > fe && (fe = Qe), Fe < Ee && (Ee = Fe)
      }
      return fe > Ee ? 1 / 0 : fe
    }
    ee.exports = function(ee, Pe, Be, fe) {
      var Ee = Me(Pe, Be, fe);
      if (Ee === 1 / 0) ee = null;
      else {
        ee = ee || [];
        for (var Ne = 0; Ne < Pe.length; Ne++) ee[Ne] = Pe[Ne] + Be[Ne] * Ee
      }
      return ee
    }, ee.exports.distance = Me
  },
  40209: (ee, Me, Pe) => {
    var Be = Pe(40217);

    function fe(ee) {
      for (var Me, Pe, fe = 0, Ee = ee.length, Ne = 0; Ne < ee.length;) {
        for (Me = ee[Ne], Pe = 0; Ne < Ee && ee[Ne] === Me;) ++Ne, ++Pe;
        fe += Be.log2(Pe) / 7 | 0, fe += Be.log2(Me >>> 0) / 7 | 0, fe += 2
      }
      return fe
    }
    Me.size = fe, Me.encode = function(ee, Me) {
      Me || (Me = new Uint8Array(fe(ee)));
      for (var Pe, Be, Ee = 0, Ne = Me.length, Qe = 0; Qe < ee.length;) {
        for (Pe = ee[Qe], Be = 0; Qe < ee.length && ee[Qe] === Pe;) ++Qe, ++Be;
        for (; Ee < Ne && Be >= 128;) Me[Ee++] = 128 + (127 & Be), Be >>>= 7;
        if (Ee >= Ne) throw new Error("RLE buffer overflow");
        for (Me[Ee++] = Be, Pe >>>= 0; Ee < Ne && Pe >= 128;) Me[Ee++] = 128 + (127 & Pe), Pe >>>= 7;
        if (Ee >= Ne) throw new Error("RLE buffer overflow");
        Me[Ee++] = Pe
      }
      return Me
    }, Me.decode = function(ee, Me) {
      for (var Pe, Be, fe, Ee, Ne = Me.length, Qe = ee.length, Fe = 0, ge = 0; ge < Qe;) {
        for (Pe = 0, Be = 0; ge < Qe && ee[ge] >= 128;) Pe += (127 & ee[ge++]) << Be, Be += 7;
        if (Pe += ee[ge++] << Be, ge >= Qe) throw new Error("RLE buffer underrun");
        if (Fe + Pe > Ne) throw new Error("Chunk buffer overflow");
        for (fe = 0, Be = 0; ge < Qe && ee[ge] >= 128;) fe += (127 & ee[ge++]) << Be, Be += 7;
        if (ge >= Qe) throw new Error("RLE buffer underrun");
        for (fe += ee[ge++] << Be, Ee = 0; Ee < Pe; ++Ee) Me[Fe++] = fe
      }
      return Me
    }
  },
  40217: (ee, Me) => {
    function Pe(ee) {
      var Me = 32;
      return (ee &= -ee) && Me--, 65535 & ee && (Me -= 16), 16711935 & ee && (Me -= 8), 252645135 & ee && (Me -= 4), 858993459 & ee && (Me -= 2), 1431655765 & ee && (Me -= 1), Me
    }
    Me.INT_BITS = 32, Me.INT_MAX = 2147483647, Me.INT_MIN = -1 << 31, Me.sign = function(ee) {
      return (ee > 0) - (ee < 0)
    }, Me.abs = function(ee) {
      var Me = ee >> 31;
      return (ee ^ Me) - Me
    }, Me.min = function(ee, Me) {
      return Me ^ (ee ^ Me) & -(ee < Me)
    }, Me.max = function(ee, Me) {
      return ee ^ (ee ^ Me) & -(ee < Me)
    }, Me.isPow2 = function(ee) {
      return !(ee & ee - 1) && !!ee
    }, Me.log2 = function(ee) {
      var Me, Pe;
      return Me = (ee > 65535) << 4, Me |= Pe = ((ee >>>= Me) > 255) << 3, Me |= Pe = ((ee >>>= Pe) > 15) << 2, (Me |= Pe = ((ee >>>= Pe) > 3) << 1) | (ee >>>= Pe) >> 1
    }, Me.log10 = function(ee) {
      return ee >= 1e9 ? 9 : ee >= 1e8 ? 8 : ee >= 1e7 ? 7 : ee >= 1e6 ? 6 : ee >= 1e5 ? 5 : ee >= 1e4 ? 4 : ee >= 1e3 ? 3 : ee >= 100 ? 2 : ee >= 10 ? 1 : 0
    }, Me.popCount = function(ee) {
      return 16843009 * ((ee = (858993459 & (ee -= ee >>> 1 & 1431655765)) + (ee >>> 2 & 858993459)) + (ee >>> 4) & 252645135) >>> 24
    }, Me.countTrailingZeros = Pe, Me.nextPow2 = function(ee) {
      return ee += 0 === ee, --ee, ee |= ee >>> 1, ee |= ee >>> 2, ee |= ee >>> 4, ee |= ee >>> 8, (ee |= ee >>> 16) + 1
    }, Me.prevPow2 = function(ee) {
      return ee |= ee >>> 1, ee |= ee >>> 2, ee |= ee >>> 4, ee |= ee >>> 8, (ee |= ee >>> 16) - (ee >>> 1)
    }, Me.parity = function(ee) {
      return ee ^= ee >>> 16, ee ^= ee >>> 8, ee ^= ee >>> 4, 27030 >>> (ee &= 15) & 1
    };
    var Be = new Array(256);
    ! function(ee) {
      for (var Me = 0; Me < 256; ++Me) {
        var Pe = Me,
          Be = Me,
          fe = 7;
        for (Pe >>>= 1; Pe; Pe >>>= 1) Be <<= 1, Be |= 1 & Pe, --fe;
        ee[Me] = Be << fe & 255
      }
    }(Be), Me.reverse = function(ee) {
      return Be[255 & ee] << 24 | Be[ee >>> 8 & 255] << 16 | Be[ee >>> 16 & 255] << 8 | Be[ee >>> 24 & 255]
    }, Me.interleave2 = function(ee, Me) {
      return (ee = 1431655765 & ((ee = 858993459 & ((ee = 252645135 & ((ee = 16711935 & ((ee &= 65535) | ee << 8)) | ee << 4)) | ee << 2)) | ee << 1)) | (Me = 1431655765 & ((Me = 858993459 & ((Me = 252645135 & ((Me = 16711935 & ((Me &= 65535) | Me << 8)) | Me << 4)) | Me << 2)) | Me << 1)) << 1
    }, Me.deinterleave2 = function(ee, Me) {
      return (ee = 65535 & ((ee = 16711935 & ((ee = 252645135 & ((ee = 858993459 & ((ee = ee >>> Me & 1431655765) | ee >>> 1)) | ee >>> 2)) | ee >>> 4)) | ee >>> 16)) << 16 >> 16
    }, Me.interleave3 = function(ee, Me, Pe) {
      return ee = 1227133513 & ((ee = 3272356035 & ((ee = 251719695 & ((ee = 4278190335 & ((ee &= 1023) | ee << 16)) | ee << 8)) | ee << 4)) | ee << 2), (ee |= (Me = 1227133513 & ((Me = 3272356035 & ((Me = 251719695 & ((Me = 4278190335 & ((Me &= 1023) | Me << 16)) | Me << 8)) | Me << 4)) | Me << 2)) << 1) | (Pe = 1227133513 & ((Pe = 3272356035 & ((Pe = 251719695 & ((Pe = 4278190335 & ((Pe &= 1023) | Pe << 16)) | Pe << 8)) | Pe << 4)) | Pe << 2)) << 2
    }, Me.deinterleave3 = function(ee, Me) {
      return (ee = 1023 & ((ee = 4278190335 & ((ee = 251719695 & ((ee = 3272356035 & ((ee = ee >>> Me & 1227133513) | ee >>> 2)) | ee >>> 4)) | ee >>> 8)) | ee >>> 16)) << 22 >> 22
    }, Me.nextCombination = function(ee) {
      var Me = ee | ee - 1;
      return Me + 1 | (~Me & -~Me) - 1 >>> Pe(ee) + 1
    }
  },
  39666: (ee, Me, Pe) => {
    Pe.d(Me, {
      Color3: () => Be.b,
      d: () => Be.c
    });
    var Be = Pe(39674);
    (0, Be.e)()
  },
  40247: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe
    });
    var Be = Pe(40253);
    class fe {
      static GetPlanes(ee) {
        const Me = [];
        for (let Pe = 0; Pe < 6; Pe++) Me.push(new Be.d(0, 0, 0, 0));
        return fe.GetPlanesToRef(ee, Me), Me
      }
      static GetNearPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] + Pe[2], Me.normal.y = Pe[7] + Pe[6], Me.normal.z = Pe[11] + Pe[10], Me.d = Pe[15] + Pe[14], Me.normalize()
      }
      static GetFarPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] - Pe[2], Me.normal.y = Pe[7] - Pe[6], Me.normal.z = Pe[11] - Pe[10], Me.d = Pe[15] - Pe[14], Me.normalize()
      }
      static GetLeftPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] + Pe[0], Me.normal.y = Pe[7] + Pe[4], Me.normal.z = Pe[11] + Pe[8], Me.d = Pe[15] + Pe[12], Me.normalize()
      }
      static GetRightPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] - Pe[0], Me.normal.y = Pe[7] - Pe[4], Me.normal.z = Pe[11] - Pe[8], Me.d = Pe[15] - Pe[12], Me.normalize()
      }
      static GetTopPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] - Pe[1], Me.normal.y = Pe[7] - Pe[5], Me.normal.z = Pe[11] - Pe[9], Me.d = Pe[15] - Pe[13], Me.normalize()
      }
      static GetBottomPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] + Pe[1], Me.normal.y = Pe[7] + Pe[5], Me.normal.z = Pe[11] + Pe[9], Me.d = Pe[15] + Pe[13], Me.normalize()
      }
      static GetPlanesToRef(ee, Me) {
        fe.GetNearPlaneToRef(ee, Me[0]), fe.GetFarPlaneToRef(ee, Me[1]), fe.GetLeftPlaneToRef(ee, Me[2]), fe.GetRightPlaneToRef(ee, Me[3]), fe.GetTopPlaneToRef(ee, Me[4]), fe.GetBottomPlaneToRef(ee, Me[5])
      }
      static IsPointInFrustum(ee, Me) {
        for (let Pe = 0; Pe < 6; Pe++)
          if (Me[Pe].dotCoordinate(ee) < 0) return !1;
        return !0
      }
    }
  },
  40253: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe
    });
    var Be = Pe(39549);
    class fe {
      constructor(ee, Me, Pe, fe) {
        this.normal = new Be.v(ee, Me, Pe), this.d = fe
      }
      GEe() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new fe(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let ee = this.normal.getHashCode();
        return ee = 397 * ee ^ this.d, ee
      }
      normalize() {
        const ee = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let Me = 0;
        return 0 !== ee && (Me = 1 / ee), this.normal.x *= Me, this.normal.y *= Me, this.normal.z *= Me, this.d *= Me, this
      }
      transform(ee) {
        const Me = fe._TmpMatrix;
        ee.invertToRef(Me);
        const Pe = Me.m,
          Be = this.normal.x,
          Ee = this.normal.y,
          Ne = this.normal.z,
          Qe = this.d,
          Fe = Be * Pe[0] + Ee * Pe[1] + Ne * Pe[2] + Qe * Pe[3],
          ge = Be * Pe[4] + Ee * Pe[5] + Ne * Pe[6] + Qe * Pe[7],
          Ue = Be * Pe[8] + Ee * Pe[9] + Ne * Pe[10] + Qe * Pe[11],
          Ke = Be * Pe[12] + Ee * Pe[13] + Ne * Pe[14] + Qe * Pe[15];
        return new fe(Fe, ge, Ue, Ke)
      }
      dotCoordinate(ee) {
        return this.normal.x * ee.x + this.normal.y * ee.y + this.normal.z * ee.z + this.d
      }
      copyFromPoints(ee, Me, Pe) {
        const Be = Me.x - ee.x,
          fe = Me.y - ee.y,
          Ee = Me.z - ee.z,
          Ne = Pe.x - ee.x,
          Qe = Pe.y - ee.y,
          Fe = Pe.z - ee.z,
          ge = fe * Fe - Ee * Qe,
          Ue = Ee * Ne - Be * Fe,
          Ke = Be * Qe - fe * Ne,
          ke = Math.sqrt(ge * ge + Ue * Ue + Ke * Ke);
        let ie;
        return ie = 0 !== ke ? 1 / ke : 0, this.normal.x = ge * ie, this.normal.y = Ue * ie, this.normal.z = Ke * ie, this.d = -(this.normal.x * ee.x + this.normal.y * ee.y + this.normal.z * ee.z), this
      }
      isFrontFacingTo(ee, Me) {
        return Be.v.Dot(this.normal, ee) <= Me
      }
      signedDistanceTo(ee) {
        return Be.v.Dot(ee, this.normal) + this.d
      }
      static FromArray(ee) {
        return new fe(ee[0], ee[1], ee[2], ee[3])
      }
      static FromPoints(ee, Me, Pe) {
        const Be = new fe(0, 0, 0, 0);
        return Be.copyFromPoints(ee, Me, Pe), Be
      }
      static FromPositionAndNormal(ee, Me) {
        const Pe = new fe(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ee, Me, Pe)
      }
      static FromPositionAndNormalToRef(ee, Me, Pe) {
        return Pe.normal.tV(Me), Pe.normal.normalize(), Pe.d = -ee.dot(Pe.normal), Pe
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ee, Me, Pe) {
        const fe = -(Me.x * ee.x + Me.y * ee.y + Me.z * ee.z);
        return Be.v.Dot(Pe, Me) + fe
      }
    }
    fe._TmpMatrix = Be.e.Identity()
  },
  39545: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      Matrix: () => Be.e,
      Quaternion: () => Be.g,
      RegisterMathVector: () => Be.k,
      TmpVectors: () => Be.o,
      Vector2: () => Be.s,
      qd: () => Be.v,
      Vector4: () => Be.x
    });
    var Be = Pe(39549);
    (0, Be.k)()
  },
  40608: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Be
    });
    class Be {
      constructor(ee, Me, Pe, Be) {
        this.x = ee, this.y = Me, this.width = Pe, this.height = Be
      }
      toGlobal(ee, Me) {
        return new Be(this.x * ee, this.y * Me, this.width * ee, this.height * Me)
      }
      toGlobalToRef(ee, Me, Pe) {
        return Pe.x = this.x * ee, Pe.y = this.y * Me, Pe.width = this.width * ee, Pe.height = this.height * Me, this
      }
      clone() {
        return new Be(this.x, this.y, this.width, this.height)
      }
    }
  },
  40391: (ee, Me, Pe) => {
    function Be() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ee => {
        const Me = 16 * Math.random() | 0;
        return ("x" === ee ? Me : 3 & Me | 8).toString(16)
      }))
    }
    Pe.d(Me, {
      e: () => Be
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);