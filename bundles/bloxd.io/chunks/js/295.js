/*! For license information please see pj3onf.295.56390080.chunk.js.LICENSE.txt */
export const id = 295;
export const ids = [295, 302];
export const modules = {
  42170: ee => {
    ee.exports = function(ee) {
      return null != ee && null != ee.constructor && "function" === typeof ee.constructor.isBuffer && ee.constructor.isBuffer(ee)
    }
  },
  42159: (ee, Qe, je) => {
    var le = je(42165),
      Me = je(42167),
      ae = je(42170);
    je.g.__TYPEDARRAY_POOL || (je.g.__TYPEDARRAY_POOL = {
      UINT8: Me([32, 0]),
      UINT16: Me([32, 0]),
      UINT32: Me([32, 0]),
      INT8: Me([32, 0]),
      INT16: Me([32, 0]),
      INT32: Me([32, 0]),
      FLOAT: Me([32, 0]),
      DOUBLE: Me([32, 0]),
      DATA: Me([32, 0]),
      UINT8C: Me([32, 0]),
      BUFFER: Me([32, 0])
    });
    var Re = "undefined" !== typeof Uint8ClampedArray,
      ne = je.g.__TYPEDARRAY_POOL;
    ne.UINT8C || (ne.UINT8C = Me([32, 0])), ne.BUFFER || (ne.BUFFER = Me([32, 0]));
    var Ye = ne.DATA,
      re = ne.BUFFER;

    function oe(ee) {
      if (ee) {
        var Qe = ee.length || ee.byteLength,
          je = le.log2(Qe);
        Ye[je].push(ee)
      }
    }

    function Ke(ee) {
      ee = le.nextPow2(ee);
      var Qe = le.log2(ee),
        je = Ye[Qe];
      return je.length > 0 ? je.pop() : new ArrayBuffer(ee)
    }

    function ie(ee) {
      return new Uint8Array(Ke(ee), 0, ee)
    }

    function Ae(ee) {
      return new Uint16Array(Ke(2 * ee), 0, ee)
    }

    function we(ee) {
      return new Uint32Array(Ke(4 * ee), 0, ee)
    }

    function fe(ee) {
      return new Int8Array(Ke(ee), 0, ee)
    }

    function Ne(ee) {
      return new Int16Array(Ke(2 * ee), 0, ee)
    }

    function Pe(ee) {
      return new Int32Array(Ke(4 * ee), 0, ee)
    }

    function me(ee) {
      return new Float32Array(Ke(4 * ee), 0, ee)
    }

    function pe(ee) {
      return new Float64Array(Ke(8 * ee), 0, ee)
    }

    function ce(ee) {
      return Re ? new Uint8ClampedArray(Ke(ee), 0, ee) : ie(ee)
    }

    function ve(ee) {
      return new DataView(Ke(ee), 0, ee)
    }
    Qe.free = function(ee) {
      if (ae(ee)) re[le.log2(ee.length)].push(ee);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(ee) && (ee = ee.buffer), !ee) return;
        var Qe = ee.length || ee.byteLength,
          je = 0 | le.log2(Qe);
        Ye[je].push(ee)
      }
    }, Qe.freeUint8 = Qe.freeUint16 = Qe.freeUint32 = Qe.freeInt8 = Qe.freeInt16 = Qe.freeInt32 = Qe.freeFloat32 = Qe.freeFloat = Qe.freeFloat64 = Qe.freeDouble = Qe.freeUint8Clamped = Qe.freeDataView = function(ee) {
      oe(ee.buffer)
    }, Qe.freeArrayBuffer = oe, Qe.freeBuffer = function(ee) {
      re[le.log2(ee.length)].push(ee)
    }, Qe.malloc = function(ee, Qe) {
      if (void 0 === Qe || "arraybuffer" === Qe) return Ke(ee);
      switch (Qe) {
        case "uint8":
          return ie(ee);
        case "uint16":
          return Ae(ee);
        case "uint32":
          return we(ee);
        case "int8":
          return fe(ee);
        case "int16":
          return Ne(ee);
        case "int32":
          return Pe(ee);
        case "float":
        case "float32":
          return me(ee);
        case "double":
        case "float64":
          return pe(ee);
        case "uint8_clamped":
          return ce(ee);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return ve(ee);
        default:
          return null
      }
      return null
    }, Qe.mallocArrayBuffer = Ke, Qe.mallocUint8 = ie, Qe.mallocUint16 = Ae, Qe.mallocUint32 = we, Qe.mallocInt8 = fe, Qe.mallocInt16 = Ne, Qe.mallocInt32 = Pe, Qe.mallocFloat32 = Qe.mallocFloat = me, Qe.mallocFloat64 = Qe.mallocDouble = pe, Qe.mallocUint8Clamped = ce, Qe.mallocDataView = ve, Qe.clearCache = function() {
      for (var ee = 0; ee < 32; ++ee) ne.UINT8[ee].length = 0, ne.UINT16[ee].length = 0, ne.UINT32[ee].length = 0, ne.INT8[ee].length = 0, ne.INT16[ee].length = 0, ne.INT32[ee].length = 0, ne.FLOAT[ee].length = 0, ne.DOUBLE[ee].length = 0, ne.UINT8C[ee].length = 0, Ye[ee].length = 0, re[ee].length = 0
    }
  },
  42165: (ee, Qe) => {
    function je(ee) {
      var Qe = 32;
      return (ee &= -ee) && Qe--, 65535 & ee && (Qe -= 16), 16711935 & ee && (Qe -= 8), 252645135 & ee && (Qe -= 4), 858993459 & ee && (Qe -= 2), 1431655765 & ee && (Qe -= 1), Qe
    }
    Qe.INT_BITS = 32, Qe.INT_MAX = 2147483647, Qe.INT_MIN = -1 << 31, Qe.sign = function(ee) {
      return (ee > 0) - (ee < 0)
    }, Qe.abs = function(ee) {
      var Qe = ee >> 31;
      return (ee ^ Qe) - Qe
    }, Qe.min = function(ee, Qe) {
      return Qe ^ (ee ^ Qe) & -(ee < Qe)
    }, Qe.max = function(ee, Qe) {
      return ee ^ (ee ^ Qe) & -(ee < Qe)
    }, Qe.isPow2 = function(ee) {
      return !(ee & ee - 1) && !!ee
    }, Qe.log2 = function(ee) {
      var Qe, je;
      return Qe = (ee > 65535) << 4, Qe |= je = ((ee >>>= Qe) > 255) << 3, Qe |= je = ((ee >>>= je) > 15) << 2, (Qe |= je = ((ee >>>= je) > 3) << 1) | (ee >>>= je) >> 1
    }, Qe.log10 = function(ee) {
      return ee >= 1e9 ? 9 : ee >= 1e8 ? 8 : ee >= 1e7 ? 7 : ee >= 1e6 ? 6 : ee >= 1e5 ? 5 : ee >= 1e4 ? 4 : ee >= 1e3 ? 3 : ee >= 100 ? 2 : ee >= 10 ? 1 : 0
    }, Qe.popCount = function(ee) {
      return 16843009 * ((ee = (858993459 & (ee -= ee >>> 1 & 1431655765)) + (ee >>> 2 & 858993459)) + (ee >>> 4) & 252645135) >>> 24
    }, Qe.countTrailingZeros = je, Qe.nextPow2 = function(ee) {
      return ee += 0 === ee, --ee, ee |= ee >>> 1, ee |= ee >>> 2, ee |= ee >>> 4, ee |= ee >>> 8, (ee |= ee >>> 16) + 1
    }, Qe.prevPow2 = function(ee) {
      return ee |= ee >>> 1, ee |= ee >>> 2, ee |= ee >>> 4, ee |= ee >>> 8, (ee |= ee >>> 16) - (ee >>> 1)
    }, Qe.parity = function(ee) {
      return ee ^= ee >>> 16, ee ^= ee >>> 8, ee ^= ee >>> 4, 27030 >>> (ee &= 15) & 1
    };
    var le = new Array(256);
    ! function(ee) {
      for (var Qe = 0; Qe < 256; ++Qe) {
        var je = Qe,
          le = Qe,
          Me = 7;
        for (je >>>= 1; je; je >>>= 1) le <<= 1, le |= 1 & je, --Me;
        ee[Qe] = le << Me & 255
      }
    }(le), Qe.reverse = function(ee) {
      return le[255 & ee] << 24 | le[ee >>> 8 & 255] << 16 | le[ee >>> 16 & 255] << 8 | le[ee >>> 24 & 255]
    }, Qe.interleave2 = function(ee, Qe) {
      return (ee = 1431655765 & ((ee = 858993459 & ((ee = 252645135 & ((ee = 16711935 & ((ee &= 65535) | ee << 8)) | ee << 4)) | ee << 2)) | ee << 1)) | (Qe = 1431655765 & ((Qe = 858993459 & ((Qe = 252645135 & ((Qe = 16711935 & ((Qe &= 65535) | Qe << 8)) | Qe << 4)) | Qe << 2)) | Qe << 1)) << 1
    }, Qe.deinterleave2 = function(ee, Qe) {
      return (ee = 65535 & ((ee = 16711935 & ((ee = 252645135 & ((ee = 858993459 & ((ee = ee >>> Qe & 1431655765) | ee >>> 1)) | ee >>> 2)) | ee >>> 4)) | ee >>> 16)) << 16 >> 16
    }, Qe.interleave3 = function(ee, Qe, je) {
      return ee = 1227133513 & ((ee = 3272356035 & ((ee = 251719695 & ((ee = 4278190335 & ((ee &= 1023) | ee << 16)) | ee << 8)) | ee << 4)) | ee << 2), (ee |= (Qe = 1227133513 & ((Qe = 3272356035 & ((Qe = 251719695 & ((Qe = 4278190335 & ((Qe &= 1023) | Qe << 16)) | Qe << 8)) | Qe << 4)) | Qe << 2)) << 1) | (je = 1227133513 & ((je = 3272356035 & ((je = 251719695 & ((je = 4278190335 & ((je &= 1023) | je << 16)) | je << 8)) | je << 4)) | je << 2)) << 2
    }, Qe.deinterleave3 = function(ee, Qe) {
      return (ee = 1023 & ((ee = 4278190335 & ((ee = 251719695 & ((ee = 3272356035 & ((ee = ee >>> Qe & 1227133513) | ee >>> 2)) | ee >>> 4)) | ee >>> 8)) | ee >>> 16)) << 22 >> 22
    }, Qe.nextCombination = function(ee) {
      var Qe = ee | ee - 1;
      return Qe + 1 | (~Qe & -~Qe) - 1 >>> je(ee) + 1
    }
  },
  42153: (ee, Qe, je) => {
    ee.exports = function(ee, Qe, je) {
      switch (arguments.length) {
        case 1:
          return le = [], re(Me = ee, Me, oe, !0), le;
        case 2:
          return "function" === typeof Qe ? re(ee, ee, Qe, !0) : function(ee, Qe) {
            return le = [], re(ee, Qe, oe, !1), le
          }(ee, Qe);
        case 3:
          return re(ee, Qe, je, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var Me
    };
    var le, Me = je(42159),
      ae = je(42176),
      Re = je(42192);

    function ne(ee, Qe) {
      for (var je = 0; je < ee; ++je)
        if (!(Qe[je] <= Qe[je + ee])) return !0;
      return !1
    }

    function Ye(ee, Qe, je, le) {
      for (var Me = 0, ae = 0, Re = 0, Ye = ee.length; Re < Ye; ++Re) {
        var re = ee[Re];
        if (!ne(Qe, re)) {
          for (var oe = 0; oe < 2 * Qe; ++oe) je[Me++] = re[oe];
          le[ae++] = Re
        }
      }
      return ae
    }

    function re(ee, Qe, je, le) {
      var ne = ee.length,
        re = Qe.length;
      if (!(ne <= 0 || re <= 0)) {
        var oe = ee[0].length >>> 1;
        if (!(oe <= 0)) {
          var Ke, ie = Me.mallocDouble(2 * oe * ne),
            Ae = Me.mallocInt32(ne);
          if ((ne = Ye(ee, oe, ie, Ae)) > 0) {
            if (1 === oe && le) ae.init(ne), Ke = ae.sweepComplete(oe, je, 0, ne, ie, Ae, 0, ne, ie, Ae);
            else {
              var we = Me.mallocDouble(2 * oe * re),
                fe = Me.mallocInt32(re);
              (re = Ye(Qe, oe, we, fe)) > 0 && (ae.init(ne + re), Ke = 1 === oe ? ae.sweepBipartite(oe, je, 0, ne, ie, Ae, 0, re, we, fe) : Re(oe, je, le, ne, ie, Ae, re, we, fe), Me.free(we), Me.free(fe))
            }
            Me.free(ie), Me.free(Ae)
          }
          return Ke
        }
      }
    }

    function oe(ee, Qe) {
      le.push([ee, Qe])
    }
  },
  42196: (ee, Qe) => {
    var je = "d",
      le = "ax",
      Me = "fp",
      ae = "es",
      Re = "rs",
      ne = "re",
      Ye = "rb",
      re = "bs",
      oe = "be",
      Ke = "bb",
      ie = [je, le, "vv", Re, ne, Ye, "ri", re, oe, Ke, "bi"];

    function Ae(ee) {
      var Qe = "bruteForce" + (ee ? "Full" : "Partial"),
        le = [],
        Re = ie.slice();
      ee || Re.splice(3, 0, Me);
      var ne = ["function " + Qe + "(" + Re.join() + "){"];

      function Ye(Qe, Me) {
        var Re = function(ee, Qe, le) {
          var Me = "bruteForce" + (ee ? "Red" : "Blue") + (Qe ? "Flip" : "") + (le ? "Full" : ""),
            Re = ["function ", Me, "(", ie.join(), "){", "var ", ae, "=2*", je, ";"],
            ne = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            Ye = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (le ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return ee ? Re.push(ne, "Q", ":", Ye) : Re.push(Ye, "Q", ":", ne), le ? Re.push("if(y1<x0||x1<y0)continue;") : Qe ? Re.push("if(y0<=x0||x1<y0)continue;") : Re.push("if(y0<x0||x1<y0)continue;"), Re.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), Qe ? Re.push("yi,xi") : Re.push("xi,yi"), Re.push(");if(rv!==void 0)return rv;}}}"), {
            name: Me,
            code: Re.join("")
          }
        }(Qe, Me, ee);
        le.push(Re.code), ne.push("return " + Re.name + "(" + ie.join() + ");")
      }
      ne.push("if(re-rs>be-bs){"), ee ? (Ye(!0, !1), ne.push("}else{"), Ye(!1, !1)) : (ne.push("if(fp){"), Ye(!0, !0), ne.push("}else{"), Ye(!0, !1), ne.push("}}else{if(fp){"), Ye(!1, !0), ne.push("}else{"), Ye(!1, !1), ne.push("}")), ne.push("}}return " + Qe);
      var re = le.join("") + ne.join("");
      return new Function(re)()
    }
    Qe.partial = Ae(!1), Qe.full = Ae(!0)
  },
  42192: (ee, Qe, je) => {
    ee.exports = function(ee, Qe, je, ae, oe, te, Be, ze, Le) {
      ! function(ee, Qe) {
        var je = 8 * Me.log2(Qe + 1) * (ee + 1) | 0,
          ae = Me.nextPow2(ce * je);
        Se.length < ae && (le.free(Se), Se = le.mallocInt32(ae));
        var Re = Me.nextPow2(ve * je);
        he.length < Re && (le.free(he), he = le.mallocDouble(Re))
      }(ee, ae + Be);
      var Te, Ue = 0,
        qe = 2 * ee;
      Ge(Ue++, 0, 0, ae, 0, Be, je ? 16 : 0, -1 / 0, 1 / 0), je || Ge(Ue++, 0, 0, Be, 0, ae, 1, -1 / 0, 1 / 0);
      for (; Ue > 0;) {
        var Je = (Ue -= 1) * ce,
          We = Se[Je],
          Ce = Se[Je + 1],
          ye = Se[Je + 2],
          Ie = Se[Je + 3],
          He = Se[Je + 4],
          se = Se[Je + 5],
          be = Ue * ve,
          de = he[be],
          ke = he[be + 1],
          Oe = 1 & se,
          Xe = !!(16 & se),
          xe = oe,
          Ee = te,
          Ve = ze,
          ue = Le;
        if (Oe && (xe = ze, Ee = Le, Ve = oe, ue = te), !(2 & se && Ce >= (ye = Ne(ee, We, Ce, ye, xe, Ee, ke))) && !(4 & se && (Ce = Pe(ee, We, Ce, ye, xe, Ee, de)) >= ye)) {
          var Ze = ye - Ce,
            De = He - Ie;
          if (Xe) {
            if (ee * Ze * (Ze + De) < Ae) {
              if (void 0 !== (Te = Ye.scanComplete(ee, We, Qe, Ce, ye, xe, Ee, Ie, He, Ve, ue))) return Te;
              continue
            }
          } else {
            if (ee * Math.min(Ze, De) < Ke) {
              if (void 0 !== (Te = Re(ee, We, Qe, Oe, Ce, ye, xe, Ee, Ie, He, Ve, ue))) return Te;
              continue
            }
            if (ee * Ze * De < ie) {
              if (void 0 !== (Te = Ye.scanBipartite(ee, We, Qe, Oe, Ce, ye, xe, Ee, Ie, He, Ve, ue))) return Te;
              continue
            }
          }
          var eQ = we(ee, We, Ce, ye, xe, Ee, de, ke);
          if (Ce < eQ)
            if (ee * (eQ - Ce) < Ke) {
              if (void 0 !== (Te = ne(ee, We + 1, Qe, Ce, eQ, xe, Ee, Ie, He, Ve, ue))) return Te
            } else if (We === ee - 2) {
            if (void 0 !== (Te = Oe ? Ye.sweepBipartite(ee, Qe, Ie, He, Ve, ue, Ce, eQ, xe, Ee) : Ye.sweepBipartite(ee, Qe, Ce, eQ, xe, Ee, Ie, He, Ve, ue))) return Te
          } else Ge(Ue++, We + 1, Ce, eQ, Ie, He, Oe, -1 / 0, 1 / 0), Ge(Ue++, We + 1, Ie, He, Ce, eQ, 1 ^ Oe, -1 / 0, 1 / 0);
          if (eQ < ye) {
            var QQ = re(ee, We, Ie, He, Ve, ue),
              jQ = Ve[qe * QQ + We],
              lQ = fe(ee, We, QQ, He, Ve, ue, jQ);
            if (lQ < He && Ge(Ue++, We, eQ, ye, lQ, He, (4 | Oe) + (Xe ? 16 : 0), jQ, ke), Ie < QQ && Ge(Ue++, We, eQ, ye, Ie, QQ, (2 | Oe) + (Xe ? 16 : 0), de, jQ), QQ + 1 === lQ) {
              if (void 0 !== (Te = Xe ? ge(ee, We, Qe, eQ, ye, xe, Ee, QQ, Ve, ue[QQ]) : Fe(ee, We, Qe, Oe, eQ, ye, xe, Ee, QQ, Ve, ue[QQ]))) return Te
            } else if (QQ < lQ) {
              var MQ;
              if (Xe) {
                if (eQ < (MQ = me(ee, We, eQ, ye, xe, Ee, jQ))) {
                  var aQ = fe(ee, We, eQ, MQ, xe, Ee, jQ);
                  if (We === ee - 2) {
                    if (eQ < aQ && void 0 !== (Te = Ye.sweepComplete(ee, Qe, eQ, aQ, xe, Ee, QQ, lQ, Ve, ue))) return Te;
                    if (aQ < MQ && void 0 !== (Te = Ye.sweepBipartite(ee, Qe, aQ, MQ, xe, Ee, QQ, lQ, Ve, ue))) return Te
                  } else eQ < aQ && Ge(Ue++, We + 1, eQ, aQ, QQ, lQ, 16, -1 / 0, 1 / 0), aQ < MQ && (Ge(Ue++, We + 1, aQ, MQ, QQ, lQ, 0, -1 / 0, 1 / 0), Ge(Ue++, We + 1, QQ, lQ, aQ, MQ, 1, -1 / 0, 1 / 0))
                }
              } else eQ < (MQ = Oe ? pe(ee, We, eQ, ye, xe, Ee, jQ) : me(ee, We, eQ, ye, xe, Ee, jQ)) && (We === ee - 2 ? Te = Oe ? Ye.sweepBipartite(ee, Qe, QQ, lQ, Ve, ue, eQ, MQ, xe, Ee) : Ye.sweepBipartite(ee, Qe, eQ, MQ, xe, Ee, QQ, lQ, Ve, ue) : (Ge(Ue++, We + 1, eQ, MQ, QQ, lQ, Oe, -1 / 0, 1 / 0), Ge(Ue++, We + 1, QQ, lQ, eQ, MQ, 1 ^ Oe, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var le = je(42159),
      Me = je(42165),
      ae = je(42196),
      Re = ae.partial,
      ne = ae.full,
      Ye = je(42176),
      re = je(42201),
      oe = je(42203),
      Ke = 128,
      ie = 1 << 22,
      Ae = 1 << 22,
      we = oe("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      fe = oe("lo===p0", ["p0"]),
      Ne = oe("lo<p0", ["p0"]),
      Pe = oe("hi<=p0", ["p0"]),
      me = oe("lo<=p0&&p0<=hi", ["p0"]),
      pe = oe("lo<p0&&p0<=hi", ["p0"]),
      ce = 6,
      ve = 2,
      Se = le.mallocInt32(1024),
      he = le.mallocDouble(1024);

    function Ge(ee, Qe, je, le, Me, ae, Re, ne, Ye) {
      var re = ce * ee;
      Se[re] = Qe, Se[re + 1] = je, Se[re + 2] = le, Se[re + 3] = Me, Se[re + 4] = ae, Se[re + 5] = Re;
      var oe = ve * ee;
      he[oe] = ne, he[oe + 1] = Ye
    }

    function Fe(ee, Qe, je, le, Me, ae, Re, ne, Ye, re, oe) {
      var Ke = 2 * ee,
        ie = Ye * Ke,
        Ae = re[ie + Qe];
      ee: for (var we = Me, fe = Me * Ke; we < ae; ++we, fe += Ke) {
        var Ne = Re[fe + Qe],
          Pe = Re[fe + Qe + ee];
        if (!(Ae < Ne || Pe < Ae) && (!le || Ae !== Ne)) {
          for (var me, pe = ne[we], ce = Qe + 1; ce < ee; ++ce) {
            Ne = Re[fe + ce], Pe = Re[fe + ce + ee];
            var ve = re[ie + ce],
              Se = re[ie + ce + ee];
            if (Pe < ve || Se < Ne) continue ee
          }
          if (void 0 !== (me = le ? je(oe, pe) : je(pe, oe))) return me
        }
      }
    }

    function ge(ee, Qe, je, le, Me, ae, Re, ne, Ye, re) {
      var oe = 2 * ee,
        Ke = ne * oe,
        ie = Ye[Ke + Qe];
      ee: for (var Ae = le, we = le * oe; Ae < Me; ++Ae, we += oe) {
        var fe = Re[Ae];
        if (fe !== re) {
          var Ne = ae[we + Qe],
            Pe = ae[we + Qe + ee];
          if (!(ie < Ne || Pe < ie)) {
            for (var me = Qe + 1; me < ee; ++me) {
              Ne = ae[we + me], Pe = ae[we + me + ee];
              var pe = Ye[Ke + me],
                ce = Ye[Ke + me + ee];
              if (Pe < pe || ce < Ne) continue ee
            }
            var ve = je(fe, re);
            if (void 0 !== ve) return ve
          }
        }
      }
    }
  },
  42201: (ee, Qe, je) => {
    ee.exports = function(ee, Qe, je, Re, ne, Ye) {
      if (Re <= je + 1) return je;
      var re = je,
        oe = Re,
        Ke = Re + je >>> 1,
        ie = 2 * ee,
        Ae = Ke,
        we = ne[ie * Ke + Qe];
      for (; re < oe;) {
        if (oe - re < Me) {
          ae(ee, Qe, re, oe, ne, Ye), we = ne[ie * Ke + Qe];
          break
        }
        var fe = oe - re,
          Ne = Math.random() * fe + re | 0,
          Pe = ne[ie * Ne + Qe],
          me = Math.random() * fe + re | 0,
          pe = ne[ie * me + Qe],
          ce = Math.random() * fe + re | 0,
          ve = ne[ie * ce + Qe];
        Pe <= pe ? ve >= pe ? (Ae = me, we = pe) : Pe >= ve ? (Ae = Ne, we = Pe) : (Ae = ce, we = ve) : pe >= ve ? (Ae = me, we = pe) : ve >= Pe ? (Ae = Ne, we = Pe) : (Ae = ce, we = ve);
        for (var Se = ie * (oe - 1), he = ie * Ae, Ge = 0; Ge < ie; ++Ge, ++Se, ++he) {
          var Fe = ne[Se];
          ne[Se] = ne[he], ne[he] = Fe
        }
        var ge = Ye[oe - 1];
        Ye[oe - 1] = Ye[Ae], Ye[Ae] = ge;
        for (Se = ie * (oe - 1), he = ie * (Ae = le(ee, Qe, re, oe - 1, ne, Ye, we)), Ge = 0; Ge < ie; ++Ge, ++Se, ++he) {
          Fe = ne[Se];
          ne[Se] = ne[he], ne[he] = Fe
        }
        ge = Ye[oe - 1];
        if (Ye[oe - 1] = Ye[Ae], Ye[Ae] = ge, Ke < Ae) {
          for (oe = Ae - 1; re < oe && ne[ie * (oe - 1) + Qe] === we;) oe -= 1;
          oe += 1
        } else {
          if (!(Ae < Ke)) break;
          for (re = Ae + 1; re < oe && ne[ie * re + Qe] === we;) re += 1
        }
      }
      return le(ee, Qe, je, Ke, ne, Ye, ne[ie * Ke + Qe])
    };
    var le = je(42203)("lo<p0", ["p0"]),
      Me = 8;

    function ae(ee, Qe, je, le, Me, ae) {
      for (var Re = 2 * ee, ne = Re * (je + 1) + Qe, Ye = je + 1; Ye < le; ++Ye, ne += Re)
        for (var re = Me[ne], oe = Ye, Ke = Re * (Ye - 1); oe > je && Me[Ke + Qe] > re; --oe, Ke -= Re) {
          for (var ie = Ke, Ae = Ke + Re, we = 0; we < Re; ++we, ++ie, ++Ae) {
            var fe = Me[ie];
            Me[ie] = Me[Ae], Me[Ae] = fe
          }
          var Ne = ae[oe];
          ae[oe] = ae[oe - 1], ae[oe - 1] = Ne
        }
    }
  },
  42203: ee => {
    ee.exports = function(ee, je) {
      var le = "abcdef".split("").concat(je),
        Me = [];
      ee.indexOf("lo") >= 0 && Me.push("lo=e[k+n]");
      ee.indexOf("hi") >= 0 && Me.push("hi=e[k+o]");
      return le.push(Qe.replace("_", Me.join()).replace("$", ee)), Function.apply(void 0, le)
    };
    var Qe = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  42183: ee => {
    ee.exports = function(ee, le) {
      le <= 4 * Qe ? je(0, le - 1, ee) : re(0, le - 1, ee)
    };
    var Qe = 32;

    function je(ee, Qe, je) {
      for (var le = 2 * (ee + 1), Me = ee + 1; Me <= Qe; ++Me) {
        for (var ae = je[le++], Re = je[le++], ne = Me, Ye = le - 2; ne-- > ee;) {
          var re = je[Ye - 2],
            oe = je[Ye - 1];
          if (re < ae) break;
          if (re === ae && oe < Re) break;
          je[Ye] = re, je[Ye + 1] = oe, Ye -= 2
        }
        je[Ye] = ae, je[Ye + 1] = Re
      }
    }

    function le(ee, Qe, je) {
      Qe *= 2;
      var le = je[ee *= 2],
        Me = je[ee + 1];
      je[ee] = je[Qe], je[ee + 1] = je[Qe + 1], je[Qe] = le, je[Qe + 1] = Me
    }

    function Me(ee, Qe, je) {
      Qe *= 2, je[ee *= 2] = je[Qe], je[ee + 1] = je[Qe + 1]
    }

    function ae(ee, Qe, je, le) {
      Qe *= 2, je *= 2;
      var Me = le[ee *= 2],
        ae = le[ee + 1];
      le[ee] = le[Qe], le[ee + 1] = le[Qe + 1], le[Qe] = le[je], le[Qe + 1] = le[je + 1], le[je] = Me, le[je + 1] = ae
    }

    function Re(ee, Qe, je, le, Me) {
      Qe *= 2, Me[ee *= 2] = Me[Qe], Me[Qe] = je, Me[ee + 1] = Me[Qe + 1], Me[Qe + 1] = le
    }

    function ne(ee, Qe, je) {
      Qe *= 2;
      var le = je[ee *= 2],
        Me = je[Qe];
      return !(le < Me) && (le !== Me || je[ee + 1] > je[Qe + 1])
    }

    function Ye(ee, Qe, je, le) {
      var Me = le[ee *= 2];
      return Me < Qe || Me === Qe && le[ee + 1] < je
    }

    function re(ee, oe, Ke) {
      var ie = (oe - ee + 1) / 6 | 0,
        Ae = ee + ie,
        we = oe - ie,
        fe = ee + oe >> 1,
        Ne = fe - ie,
        Pe = fe + ie,
        me = Ae,
        pe = Ne,
        ce = fe,
        ve = Pe,
        Se = we,
        he = ee + 1,
        Ge = oe - 1,
        Fe = 0;
      ne(me, pe, Ke) && (Fe = me, me = pe, pe = Fe), ne(ve, Se, Ke) && (Fe = ve, ve = Se, Se = Fe), ne(me, ce, Ke) && (Fe = me, me = ce, ce = Fe), ne(pe, ce, Ke) && (Fe = pe, pe = ce, ce = Fe), ne(me, ve, Ke) && (Fe = me, me = ve, ve = Fe), ne(ce, ve, Ke) && (Fe = ce, ce = ve, ve = Fe), ne(pe, Se, Ke) && (Fe = pe, pe = Se, Se = Fe), ne(pe, ce, Ke) && (Fe = pe, pe = ce, ce = Fe), ne(ve, Se, Ke) && (Fe = ve, ve = Se, Se = Fe);
      for (var ge = Ke[2 * pe], te = Ke[2 * pe + 1], Be = Ke[2 * ve], ze = Ke[2 * ve + 1], Le = 2 * me, Te = 2 * ce, Ue = 2 * Se, qe = 2 * Ae, Je = 2 * fe, We = 2 * we, Ce = 0; Ce < 2; ++Ce) {
        var ye = Ke[Le + Ce],
          Ie = Ke[Te + Ce],
          He = Ke[Ue + Ce];
        Ke[qe + Ce] = ye, Ke[Je + Ce] = Ie, Ke[We + Ce] = He
      }
      Me(Ne, ee, Ke), Me(Pe, oe, Ke);
      for (var se = he; se <= Ge; ++se)
        if (Ye(se, ge, te, Ke)) se !== he && le(se, he, Ke), ++he;
        else if (!Ye(se, Be, ze, Ke))
        for (;;) {
          if (Ye(Ge, Be, ze, Ke)) {
            Ye(Ge, ge, te, Ke) ? (ae(se, he, Ge, Ke), ++he, --Ge) : (le(se, Ge, Ke), --Ge);
            break
          }
          if (--Ge < se) break
        }
      Re(ee, he - 1, ge, te, Ke), Re(oe, Ge + 1, Be, ze, Ke), he - 2 - ee <= Qe ? je(ee, he - 2, Ke) : re(ee, he - 2, Ke), oe - (Ge + 2) <= Qe ? je(Ge + 2, oe, Ke) : re(Ge + 2, oe, Ke), Ge - he <= Qe ? je(he, Ge, Ke) : re(he, Ge, Ke)
    }
  },
  42176: (ee, Qe, je) => {
    ee.exports = {
      init: function(ee) {
        var Qe = Me.nextPow2(ee);
        Ye.length < Qe && (le.free(Ye), Ye = le.mallocInt32(Qe));
        re.length < Qe && (le.free(re), re = le.mallocInt32(Qe));
        oe.length < Qe && (le.free(oe), oe = le.mallocInt32(Qe));
        Ke.length < Qe && (le.free(Ke), Ke = le.mallocInt32(Qe));
        ie.length < Qe && (le.free(ie), ie = le.mallocInt32(Qe));
        Ae.length < Qe && (le.free(Ae), Ae = le.mallocInt32(Qe));
        var je = 8 * Qe;
        we.length < je && (le.free(we), we = le.mallocDouble(je))
      },
      sweepBipartite: function(ee, Qe, je, le, Me, ne, ie, Ae, Pe, me) {
        for (var pe = 0, ce = 2 * ee, ve = ee - 1, Se = ce - 1, he = je; he < le; ++he) {
          var Ge = ne[he],
            Fe = ce * he;
          we[pe++] = Me[Fe + ve], we[pe++] = -(Ge + 1), we[pe++] = Me[Fe + Se], we[pe++] = Ge
        }
        for (he = ie; he < Ae; ++he) {
          Ge = me[he] + Re;
          var ge = ce * he;
          we[pe++] = Pe[ge + ve], we[pe++] = -Ge, we[pe++] = Pe[ge + Se], we[pe++] = Ge
        }
        var te = pe >>> 1;
        ae(we, te);
        var Be = 0,
          ze = 0;
        for (he = 0; he < te; ++he) {
          var Le = 0 | we[2 * he + 1];
          if (Le >= Re) fe(oe, Ke, ze--, Le = Le - Re | 0);
          else if (Le >= 0) fe(Ye, re, Be--, Le);
          else if (Le <= -Re) {
            Le = -Le - Re | 0;
            for (var Te = 0; Te < Be; ++Te) {
              if (void 0 !== (Ue = Qe(Ye[Te], Le))) return Ue
            }
            Ne(oe, Ke, ze++, Le)
          } else {
            Le = -Le - 1 | 0;
            for (Te = 0; Te < ze; ++Te) {
              var Ue;
              if (void 0 !== (Ue = Qe(Le, oe[Te]))) return Ue
            }
            Ne(Ye, re, Be++, Le)
          }
        }
      },
      sweepComplete: function(ee, Qe, je, le, Me, Re, ne, Pe, me, pe) {
        for (var ce = 0, ve = 2 * ee, Se = ee - 1, he = ve - 1, Ge = je; Ge < le; ++Ge) {
          var Fe = Re[Ge] + 1 << 1,
            ge = ve * Ge;
          we[ce++] = Me[ge + Se], we[ce++] = -Fe, we[ce++] = Me[ge + he], we[ce++] = Fe
        }
        for (Ge = ne; Ge < Pe; ++Ge) {
          Fe = pe[Ge] + 1 << 1;
          var te = ve * Ge;
          we[ce++] = me[te + Se], we[ce++] = 1 | -Fe, we[ce++] = me[te + he], we[ce++] = 1 | Fe
        }
        var Be = ce >>> 1;
        ae(we, Be);
        var ze = 0,
          Le = 0,
          Te = 0;
        for (Ge = 0; Ge < Be; ++Ge) {
          var Ue = 0 | we[2 * Ge + 1],
            qe = 1 & Ue;
          if (Ge < Be - 1 && Ue >> 1 === we[2 * Ge + 3] >> 1 && (qe = 2, Ge += 1), Ue < 0) {
            for (var Je = -(Ue >> 1) - 1, We = 0; We < Te; ++We) {
              if (void 0 !== (Ce = Qe(ie[We], Je))) return Ce
            }
            if (0 !== qe)
              for (We = 0; We < ze; ++We) {
                if (void 0 !== (Ce = Qe(Ye[We], Je))) return Ce
              }
            if (1 !== qe)
              for (We = 0; We < Le; ++We) {
                var Ce;
                if (void 0 !== (Ce = Qe(oe[We], Je))) return Ce
              }
            0 === qe ? Ne(Ye, re, ze++, Je) : 1 === qe ? Ne(oe, Ke, Le++, Je) : 2 === qe && Ne(ie, Ae, Te++, Je)
          } else {
            Je = (Ue >> 1) - 1;
            0 === qe ? fe(Ye, re, ze--, Je) : 1 === qe ? fe(oe, Ke, Le--, Je) : 2 === qe && fe(ie, Ae, Te--, Je)
          }
        }
      },
      scanBipartite: function(ee, Qe, je, le, Me, ne, oe, Ke, ie, Ae, Pe, me) {
        var pe = 0,
          ce = 2 * ee,
          ve = Qe,
          Se = Qe + ee,
          he = 1,
          Ge = 1;
        le ? Ge = Re : he = Re;
        for (var Fe = Me; Fe < ne; ++Fe) {
          var ge = Fe + he,
            te = ce * Fe;
          we[pe++] = oe[te + ve], we[pe++] = -ge, we[pe++] = oe[te + Se], we[pe++] = ge
        }
        for (Fe = ie; Fe < Ae; ++Fe) {
          ge = Fe + Ge;
          var Be = ce * Fe;
          we[pe++] = Pe[Be + ve], we[pe++] = -ge
        }
        var ze = pe >>> 1;
        ae(we, ze);
        var Le = 0;
        for (Fe = 0; Fe < ze; ++Fe) {
          var Te = 0 | we[2 * Fe + 1];
          if (Te < 0) {
            var Ue = !1;
            if ((ge = -Te) >= Re ? (Ue = !le, ge -= Re) : (Ue = !!le, ge -= 1), Ue) Ne(Ye, re, Le++, ge);
            else {
              var qe = me[ge],
                Je = ce * ge,
                We = Pe[Je + Qe + 1],
                Ce = Pe[Je + Qe + 1 + ee];
              ee: for (var ye = 0; ye < Le; ++ye) {
                var Ie = Ye[ye],
                  He = ce * Ie;
                if (!(Ce < oe[He + Qe + 1] || oe[He + Qe + 1 + ee] < We)) {
                  for (var se = Qe + 2; se < ee; ++se)
                    if (Pe[Je + se + ee] < oe[He + se] || oe[He + se + ee] < Pe[Je + se]) continue ee;
                  var be, de = Ke[Ie];
                  if (void 0 !== (be = le ? je(qe, de) : je(de, qe))) return be
                }
              }
            }
          } else fe(Ye, re, Le--, Te - he)
        }
      },
      scanComplete: function(ee, Qe, je, le, Me, ne, re, oe, Ke, ie, Ae) {
        for (var fe = 0, Ne = 2 * ee, Pe = Qe, me = Qe + ee, pe = le; pe < Me; ++pe) {
          var ce = pe + Re,
            ve = Ne * pe;
          we[fe++] = ne[ve + Pe], we[fe++] = -ce, we[fe++] = ne[ve + me], we[fe++] = ce
        }
        for (pe = oe; pe < Ke; ++pe) {
          ce = pe + 1;
          var Se = Ne * pe;
          we[fe++] = ie[Se + Pe], we[fe++] = -ce
        }
        var he = fe >>> 1;
        ae(we, he);
        var Ge = 0;
        for (pe = 0; pe < he; ++pe) {
          var Fe = 0 | we[2 * pe + 1];
          if (Fe < 0) {
            if ((ce = -Fe) >= Re) Ye[Ge++] = ce - Re;
            else {
              var ge = Ae[ce -= 1],
                te = Ne * ce,
                Be = ie[te + Qe + 1],
                ze = ie[te + Qe + 1 + ee];
              ee: for (var Le = 0; Le < Ge; ++Le) {
                var Te = Ye[Le],
                  Ue = re[Te];
                if (Ue === ge) break;
                var qe = Ne * Te;
                if (!(ze < ne[qe + Qe + 1] || ne[qe + Qe + 1 + ee] < Be)) {
                  for (var Je = Qe + 2; Je < ee; ++Je)
                    if (ie[te + Je + ee] < ne[qe + Je] || ne[qe + Je + ee] < ie[te + Je]) continue ee;
                  var We = je(Ue, ge);
                  if (void 0 !== We) return We
                }
              }
            }
          } else {
            for (ce = Fe - Re, Le = Ge - 1; Le >= 0; --Le)
              if (Ye[Le] === ce) {
                for (Je = Le + 1; Je < Ge; ++Je) Ye[Je - 1] = Ye[Je];
                break
              }-- Ge
          }
        }
      }
    };
    var le = je(42159),
      Me = je(42165),
      ae = je(42183),
      Re = 1 << 28,
      ne = 1024,
      Ye = le.mallocInt32(ne),
      re = le.mallocInt32(ne),
      oe = le.mallocInt32(ne),
      Ke = le.mallocInt32(ne),
      ie = le.mallocInt32(ne),
      Ae = le.mallocInt32(ne),
      we = le.mallocDouble(8192);

    function fe(ee, Qe, je, le) {
      var Me = Qe[le],
        ae = ee[je - 1];
      ee[Me] = ae, Qe[ae] = Me
    }

    function Ne(ee, Qe, je, le) {
      ee[je] = le, Qe[le] = je
    }
  },
  42167: ee => {
    function Qe(ee, je, le) {
      var Me = 0 | ee[le];
      if (Me <= 0) return [];
      var ae, Re = new Array(Me);
      if (le === ee.length - 1)
        for (ae = 0; ae < Me; ++ae) Re[ae] = je;
      else
        for (ae = 0; ae < Me; ++ae) Re[ae] = Qe(ee, je, le + 1);
      return Re
    }
    ee.exports = function(ee, je) {
      switch ("undefined" === typeof je && (je = 0), typeof ee) {
        case "number":
          if (ee > 0) return function(ee, Qe) {
            var je, le;
            for (je = new Array(ee), le = 0; le < ee; ++le) je[le] = Qe;
            return je
          }(0 | ee, je);
          break;
        case "object":
          if ("number" === typeof ee.length) return Qe(ee, je, 0)
      }
      return []
    }
  },
  42106: (ee, Qe, je) => {
    ee.exports = function() {
      var ee = this;
      this.components = {}, this.comps = this.components;
      var Qe = this.components,
        je = 1,
        Me = {},
        ae = [],
        Re = [],
        ne = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function Ye(ee, je) {
        var le = Qe[je],
          ae = Me[je],
          Re = ae.hash[ee];
        Re && (ae.remove(ee), le.YH && (le.multi ? (Re.forEach((Qe => {
          Qe && le.YH(ee, Qe)
        })), Re.length = 0) : le.YH(ee, Re)), ne.removals.push(ae), re())
      }

      function re() {
        ne.timeout || (ne.timeout = !0, setTimeout(oe, 1))
      }

      function oe() {
        ne.timeout = !1, Ke()
      }

      function Ke() {
        ne.multiComps.length && function(ee) {
          for (var Qe = 0; Qe < ee.length; Qe++) {
            var {
              entID: je,
              data: le
            } = ee[Qe], Me = le.hash[je];
            if (Me) {
              for (var ae = 0; ae < Me.length; ae++) Me[ae] || (Me.splice(ae, 1), ae--);
              0 === Me.length && (le.remove(je), ne.removals.push(le))
            }
          }
          ee.length = 0
        }(ne.multiComps), ne.removals.length && function(ee) {
          for (var Qe = 0; Qe < ee.length; Qe++) {
            ee[Qe].flush()
          }
          ee.length = 0
        }(ne.removals)
      }
      this.bf = Me, this._systems = ae, this._renderSystems = Re, this.yee = function(Qe) {
        var le = je++;
        return Array.isArray(Qe) && Qe.forEach((Qe => ee.KV(le, Qe))), le
      }, this.deleteEntity = function(Qe) {
        return Object.keys(Me).forEach((ee => {
          Me[ee].hash[Qe] && Ye(Qe, ee)
        })), ee
      }, this.Kae = function(ee) {
        if (!ee) throw new Error("Missing component definition");
        var je = ee.name;
        if (!je) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof je) throw new Error("Component name must be a string.");
        if ("" === je) throw new Error("Component name must be a non-empty string.");
        if (Me[je]) throw new Error(`Component ${je} already exists.`);
        var ne = {};
        return ne.name = je, ne.multi = !!ee.multi, ne.order = isNaN(ee.order) ? 99 : ee.order, ne.stateConstructor = ee.stateConstructor || null, ne.state = ee.state || {}, ne.cL = ee.cL || null, ne.YH = ee.YH || null, ne.system = ee.system || null, ne.sL = ee.sL || null, Qe[je] = ne, Me[je] = new le, Me[je]._pendingMultiCleanup = !1, Me[je]._multiCleanupIDs = ne.multi ? [] : null, ne.system && (ae.push(je), ae.sort(((ee, je) => Qe[ee].order - Qe[je].order))), ne.sL && (Re.push(je), Re.sort(((ee, je) => Qe[ee].order - Qe[je].order))), je
      }, this.overwriteComponent = function(ee, je) {
        var le = Qe[ee];
        if (!le) throw new Error(`Unknown component: ${ee}`);
        if (!je) throw new Error("Missing component definition");
        if (le.name !== je.name) throw new Error("Overwriting component must use the same name property.");
        var ne = {};
        ne.name = ee, ne.multi = !!je.multi, ne.order = isNaN(je.order) ? 99 : je.order, ne.state = je.state || {}, ne.cL = je.cL || null, ne.YH = je.YH || null, ne.system = je.system || null, ne.sL = je.sL || null, Qe[ee] = ne, Me[ee]._pendingMultiCleanup = !1, Me[ee]._multiCleanupIDs = ne.multi ? [] : null;
        var Ye = ae.indexOf(ee);
        ne.system && Ye < 0 && ae.push(ee), !ne.system && Ye >= 0 && ae.splice(Ye, 1), ae.sort(((ee, je) => Qe[ee].order - Qe[je].order));
        var re = Re.indexOf(ee);
        ne.sL && re < 0 && Re.push(ee), !ne.sL && re >= 0 && Re.splice(re, 1), Re.sort(((ee, je) => Qe[ee].order - Qe[je].order));
        var oe = ne.state;
        return this.rV(ee).forEach((ee => {
          for (var Qe in oe) Qe in ee || (ee[Qe] = oe[Qe]);
          ne.cL && ne.cL(ee.oV, ee)
        })), ee
      }, this.deleteComponent = function(je) {
        var le = Me[je];
        if (!le) throw new Error(`Unknown component: ${je}`);
        le.flush(), le.list.forEach((ee => {
          ee && Ye(ee.oV || ee[0].oV, je)
        }));
        var ne = ae.indexOf(je),
          re = Re.indexOf(je);
        return ne > -1 && ae.splice(ne, 1), re > -1 && Re.splice(re, 1), Me[je].dispose(), delete Me[je], delete Qe[je], ee
      }, this.KV = function(ee, je, le) {
        var ae, Re = Qe[je],
          ne = Me[je];
        if (!ne) throw new Error(`Unknown component: ${je}.`);
        if (ne.hash[ee] && !Re.multi) throw new Error(`Entity ${ee} already has component: ${je}.`);
        if (Re.stateConstructor) {
          if (!(ae = new Re.stateConstructor).hasOwnProperty("oV")) throw new Error(`Component ${Re.name} stateConstructor type does not have property __id`);
          Object.assign(ae, Re.state, le)
        } else ae = {
          oV: ee,
          ...Re.state,
          ...le
        };
        if (ae.oV = ee, Re.multi) {
          var Ye = ne.hash[ee];
          Ye || (Ye = [], ne.add(ee, Ye)), Ye.push(ae)
        } else ne.add(ee, ae);
        return Re.cL && Re.cL(ee, ae), this
      }, this.aMe = function(ee, Qe) {
        var je = Me[Qe];
        if (!je) throw new Error(`Unknown component: ${Qe}.`);
        return !!je.hash[ee]
      }, this.cV = function(Qe, je) {
        if (!Me[je]) throw new Error(`Unknown component: ${je}.`);
        return Ye(Qe, je), ee
      }, this.getState = function(ee, Qe) {
        var je = Me[Qe];
        if (!je) throw new Error(`Unknown component: ${Qe}.`);
        return je.hash[ee]
      }, this.rV = function(ee) {
        var Qe = Me[ee];
        if (!Qe) throw new Error(`Unknown component: ${ee}.`);
        return Ke(), Qe.list
      }, this.bMe = function(ee) {
        if (!Me[ee]) throw new Error(`Unknown component: ${ee}.`);
        var Qe = Me[ee].hash;
        return ee => Qe[ee]
      }, this.EMe = function(ee) {
        if (!Me[ee]) throw new Error(`Unknown component: ${ee}.`);
        var Qe = Me[ee].hash;
        return ee => !!Qe[ee]
      }, this.IK = function(je) {
        Ke();
        for (var le = 0; le < ae.length; le++) {
          var Re = ae[le],
            ne = Qe[Re],
            Ye = Me[Re];
          ne.system(je, Ye.list), Ke()
        }
        return ee
      }, this.render = function(je) {
        Ke();
        for (var le = 0; le < Re.length; le++) {
          var ae = Re[le],
            ne = Qe[ae],
            Ye = Me[ae];
          ne.sL(je, Ye.list), Ke()
        }
        return ee
      }, this.removeMultiComponent = function(je, le, ae) {
        var Re = Qe[le],
          Ye = Me[le];
        if (!Ye) throw new Error(`Unknown component: ${le}.`);
        if (!Re.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(ee, Qe, je, le) {
          var Me = je.hash[ee];
          if (Me) {
            var ae = Me[le];
            ae && (Me[le] = null, Qe.YH && Qe.YH(ee, ae), ne.multiComps.push({
              entID: ee,
              data: je
            }), re())
          }
        }(je, Re, Ye, ae), ee
      }
    };
    var le = je(42112)
  },
  42112: ee => {
    function Qe(ee, Qe) {
      var je = ee._map[Qe];
      if (delete ee.hash[Qe], delete ee._map[Qe], je === ee.list.length - 1) ee.list.pop(), ee._idList.pop();
      else {
        var le = ee.list.pop();
        ee.list[je] = le;
        var Me = ee._idList.pop();
        ee._idList[je] = Me, ee._map[Me] = je
      }
    }
    ee.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(ee, Qe) {
        if ("number" === typeof this._map[ee]) {
          var je = this._map[ee];
          this.hash[ee] = Qe, this.list[je] = Qe, this._idList[je] = ee
        } else this._map[ee] = this.list.length, this.hash[ee] = Qe, this.list.push(Qe), this._idList.push(ee)
      }
      remove(ee) {
        var Qe = this._map[ee];
        this.hash[ee] = null, this.list[Qe] = null, this._pendingRemovals.push(ee)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var ee = 0; ee < this._pendingRemovals.length; ee++) {
          var je = this._pendingRemovals[ee];
          null === this.hash[je] && Qe(this, je)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  41912: (ee, Qe, je) => {
    ee = je.nmd(ee);
    var le = "__lodash_hash_undefined__",
      Me = 9007199254740991,
      ae = "[object Arguments]",
      Re = "[object Boolean]",
      ne = "[object Date]",
      Ye = "[object Function]",
      re = "[object GeneratorFunction]",
      oe = "[object Map]",
      Ke = "[object Number]",
      ie = "[object Object]",
      Ae = "[object Promise]",
      we = "[object RegExp]",
      fe = "[object Set]",
      Ne = "[object String]",
      Pe = "[object Symbol]",
      me = "[object WeakMap]",
      pe = "[object ArrayBuffer]",
      ce = "[object DataView]",
      ve = "[object Float32Array]",
      Se = "[object Float64Array]",
      he = "[object Int8Array]",
      Ge = "[object Int16Array]",
      Fe = "[object Int32Array]",
      ge = "[object Uint8Array]",
      te = "[object Uint8ClampedArray]",
      Be = "[object Uint16Array]",
      ze = "[object Uint32Array]",
      Le = /\w*$/,
      Te = /^\[object .+?Constructor\]$/,
      Ue = /^(?:0|[1-9]\d*)$/,
      qe = {};
    qe[ae] = qe["[object Array]"] = qe[pe] = qe[ce] = qe[Re] = qe[ne] = qe[ve] = qe[Se] = qe[he] = qe[Ge] = qe[Fe] = qe[oe] = qe[Ke] = qe[ie] = qe[we] = qe[fe] = qe[Ne] = qe[Pe] = qe[ge] = qe[te] = qe[Be] = qe[ze] = !0, qe["[object Error]"] = qe[Ye] = qe[me] = !1;
    var Je = "object" == typeof je.g && je.g && je.g.Object === Object && je.g,
      We = "object" == typeof self && self && self.Object === Object && self,
      Ce = Je || We || Function("return this")(),
      ye = Qe && !Qe.nodeType && Qe,
      Ie = ye && ee && !ee.nodeType && ee,
      He = Ie && Ie.exports === ye;

    function se(ee, Qe) {
      return ee.set(Qe[0], Qe[1]), ee
    }

    function be(ee, Qe) {
      return ee.add(Qe), ee
    }

    function de(ee, Qe, je, le) {
      var Me = -1,
        ae = ee ? ee.length : 0;
      for (le && ae && (je = ee[++Me]); ++Me < ae;) je = Qe(je, ee[Me], Me, ee);
      return je
    }

    function ke(ee) {
      var Qe = !1;
      if (null != ee && "function" != typeof ee.toString) try {
        Qe = !!(ee + "")
      } catch (je) {}
      return Qe
    }

    function Oe(ee) {
      var Qe = -1,
        je = Array(ee.size);
      return ee.forEach((function(ee, le) {
        je[++Qe] = [le, ee]
      })), je
    }

    function Xe(ee, Qe) {
      return function(je) {
        return ee(Qe(je))
      }
    }

    function xe(ee) {
      var Qe = -1,
        je = Array(ee.size);
      return ee.forEach((function(ee) {
        je[++Qe] = ee
      })), je
    }
    var Ee = Array.prototype,
      Ve = Function.prototype,
      ue = Object.prototype,
      Ze = Ce["__core-js_shared__"],
      De = function() {
        var ee = /[^.]+$/.exec(Ze && Ze.keys && Ze.keys.IE_PROTO || "");
        return ee ? "Symbol(src)_1." + ee : ""
      }(),
      eQ = Ve.toString,
      QQ = ue.hasOwnProperty,
      jQ = ue.toString,
      lQ = RegExp("^" + eQ.call(QQ).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      MQ = He ? Ce.AK : void 0,
      aQ = Ce.Symbol,
      RQ = Ce.Uint8Array,
      nQ = Xe(Object.getPrototypeOf, Object),
      YQ = Object.create,
      rQ = ue.propertyIsEnumerable,
      oQ = Ee.splice,
      KQ = Object.getOwnPropertySymbols,
      iQ = MQ ? MQ.isBuffer : void 0,
      AQ = Xe(Object.keys, Object),
      wQ = HQ(Ce, "DataView"),
      fQ = HQ(Ce, "Map"),
      NQ = HQ(Ce, "Promise"),
      PQ = HQ(Ce, "Set"),
      mQ = HQ(Ce, "WeakMap"),
      pQ = HQ(Object, "create"),
      cQ = OQ(wQ),
      vQ = OQ(fQ),
      SQ = OQ(NQ),
      hQ = OQ(PQ),
      GQ = OQ(mQ),
      FQ = aQ ? aQ.prototype : void 0,
      gQ = FQ ? FQ.valueOf : void 0;

    function tQ(ee) {
      var Qe = -1,
        je = ee ? ee.length : 0;
      for (this.clear(); ++Qe < je;) {
        var le = ee[Qe];
        this.set(le[0], le[1])
      }
    }

    function BQ(ee) {
      var Qe = -1,
        je = ee ? ee.length : 0;
      for (this.clear(); ++Qe < je;) {
        var le = ee[Qe];
        this.set(le[0], le[1])
      }
    }

    function zQ(ee) {
      var Qe = -1,
        je = ee ? ee.length : 0;
      for (this.clear(); ++Qe < je;) {
        var le = ee[Qe];
        this.set(le[0], le[1])
      }
    }

    function LQ(ee) {
      this.__data__ = new BQ(ee)
    }

    function TQ(ee, Qe) {
      var je = xQ(ee) || function(ee) {
          return function(ee) {
            return function(ee) {
              return !!ee && "object" == typeof ee
            }(ee) && EQ(ee)
          }(ee) && QQ.call(ee, "callee") && (!rQ.call(ee, "callee") || jQ.call(ee) == ae)
        }(ee) ? function(ee, Qe) {
          for (var je = -1, le = Array(ee); ++je < ee;) le[je] = Qe(je);
          return le
        }(ee.length, String) : [],
        le = je.length,
        Me = !!le;
      for (var Re in ee) !Qe && !QQ.call(ee, Re) || Me && ("length" == Re || dQ(Re, le)) || je.push(Re);
      return je
    }

    function UQ(ee, Qe, je) {
      var le = ee[Qe];
      QQ.call(ee, Qe) && XQ(le, je) && (void 0 !== je || Qe in ee) || (ee[Qe] = je)
    }

    function qQ(ee, Qe) {
      for (var je = ee.length; je--;)
        if (XQ(ee[je][0], Qe)) return je;
      return -1
    }

    function JQ(ee, Qe, je, le, Me, Ae, me) {
      var Te;
      if (le && (Te = Ae ? le(ee, Me, Ae, me) : le(ee)), void 0 !== Te) return Te;
      if (!ZQ(ee)) return ee;
      var Ue = xQ(ee);
      if (Ue) {
        if (Te = function(ee) {
            var Qe = ee.length,
              je = ee.constructor(Qe);
            Qe && "string" == typeof ee[0] && QQ.call(ee, "index") && (je.index = ee.index, je.input = ee.input);
            return je
          }(ee), !Qe) return function(ee, Qe) {
          var je = -1,
            le = ee.length;
          Qe || (Qe = Array(le));
          for (; ++je < le;) Qe[je] = ee[je];
          return Qe
        }(ee, Te)
      } else {
        var Je = bQ(ee),
          We = Je == Ye || Je == re;
        if (VQ(ee)) return function(ee, Qe) {
          if (Qe) return ee.slice();
          var je = new ee.constructor(ee.length);
          return ee.copy(je), je
        }(ee, Qe);
        if (Je == ie || Je == ae || We && !Ae) {
          if (ke(ee)) return Ae ? ee : {};
          if (Te = function(ee) {
              return "function" != typeof ee.constructor || kQ(ee) ? {} : (Qe = nQ(ee), ZQ(Qe) ? YQ(Qe) : {});
              var Qe
            }(We ? {} : ee), !Qe) return function(ee, Qe) {
            return yQ(ee, sQ(ee), Qe)
          }(ee, function(ee, Qe) {
            return ee && yQ(Qe, DQ(Qe), ee)
          }(Te, ee))
        } else {
          if (!qe[Je]) return Ae ? ee : {};
          Te = function(ee, Qe, je, le) {
            var Me = ee.constructor;
            switch (Qe) {
              case pe:
                return CQ(ee);
              case Re:
              case ne:
                return new Me(+ee);
              case ce:
                return function(ee, Qe) {
                  var je = Qe ? CQ(ee.buffer) : ee.buffer;
                  return new ee.constructor(je, ee.byteOffset, ee.byteLength)
                }(ee, le);
              case ve:
              case Se:
              case he:
              case Ge:
              case Fe:
              case ge:
              case te:
              case Be:
              case ze:
                return function(ee, Qe) {
                  var je = Qe ? CQ(ee.buffer) : ee.buffer;
                  return new ee.constructor(je, ee.byteOffset, ee.length)
                }(ee, le);
              case oe:
                return function(ee, Qe, je) {
                  var le = Qe ? je(Oe(ee), !0) : Oe(ee);
                  return de(le, se, new ee.constructor)
                }(ee, le, je);
              case Ke:
              case Ne:
                return new Me(ee);
              case we:
                return function(ee) {
                  var Qe = new ee.constructor(ee.source, Le.exec(ee));
                  return Qe.lastIndex = ee.lastIndex, Qe
                }(ee);
              case fe:
                return function(ee, Qe, je) {
                  var le = Qe ? je(xe(ee), !0) : xe(ee);
                  return de(le, be, new ee.constructor)
                }(ee, le, je);
              case Pe:
                return ae = ee, gQ ? Object(gQ.call(ae)) : {}
            }
            var ae
          }(ee, Je, JQ, Qe)
        }
      }
      me || (me = new LQ);
      var Ce = me.get(ee);
      if (Ce) return Ce;
      if (me.set(ee, Te), !Ue) var ye = je ? function(ee) {
        return function(ee, Qe, je) {
          var le = Qe(ee);
          return xQ(ee) ? le : function(ee, Qe) {
            for (var je = -1, le = Qe.length, Me = ee.length; ++je < le;) ee[Me + je] = Qe[je];
            return ee
          }(le, je(ee))
        }(ee, DQ, sQ)
      }(ee) : DQ(ee);
      return function(ee, Qe) {
        for (var je = -1, le = ee ? ee.length : 0; ++je < le && !1 !== Qe(ee[je], je, ee););
      }(ye || ee, (function(Me, ae) {
        ye && (Me = ee[ae = Me]), UQ(Te, ae, JQ(Me, Qe, je, le, ae, ee, me))
      })), Te
    }

    function WQ(ee) {
      return !(!ZQ(ee) || (Qe = ee, De && De in Qe)) && (uQ(ee) || ke(ee) ? lQ : Te).test(OQ(ee));
      var Qe
    }

    function CQ(ee) {
      var Qe = new ee.constructor(ee.byteLength);
      return new RQ(Qe).set(new RQ(ee)), Qe
    }

    function yQ(ee, Qe, je, le) {
      je || (je = {});
      for (var Me = -1, ae = Qe.length; ++Me < ae;) {
        var Re = Qe[Me],
          ne = le ? le(je[Re], ee[Re], Re, je, ee) : void 0;
        UQ(je, Re, void 0 === ne ? ee[Re] : ne)
      }
      return je
    }

    function IQ(ee, Qe) {
      var je = ee.__data__;
      return function(ee) {
        var Qe = typeof ee;
        return "string" == Qe || "number" == Qe || "symbol" == Qe || "boolean" == Qe ? "__proto__" !== ee : null === ee
      }(Qe) ? je["string" == typeof Qe ? "string" : "hash"] : je.map
    }

    function HQ(ee, Qe) {
      var je = function(ee, Qe) {
        return null == ee ? void 0 : ee[Qe]
      }(ee, Qe);
      return WQ(je) ? je : void 0
    }
    tQ.prototype.clear = function() {
      this.__data__ = pQ ? pQ(null) : {}
    }, tQ.prototype.delete = function(ee) {
      return this.has(ee) && delete this.__data__[ee]
    }, tQ.prototype.get = function(ee) {
      var Qe = this.__data__;
      if (pQ) {
        var je = Qe[ee];
        return je === le ? void 0 : je
      }
      return QQ.call(Qe, ee) ? Qe[ee] : void 0
    }, tQ.prototype.has = function(ee) {
      var Qe = this.__data__;
      return pQ ? void 0 !== Qe[ee] : QQ.call(Qe, ee)
    }, tQ.prototype.set = function(ee, Qe) {
      return this.__data__[ee] = pQ && void 0 === Qe ? le : Qe, this
    }, BQ.prototype.clear = function() {
      this.__data__ = []
    }, BQ.prototype.delete = function(ee) {
      var Qe = this.__data__,
        je = qQ(Qe, ee);
      return !(je < 0) && (je == Qe.length - 1 ? Qe.pop() : oQ.call(Qe, je, 1), !0)
    }, BQ.prototype.get = function(ee) {
      var Qe = this.__data__,
        je = qQ(Qe, ee);
      return je < 0 ? void 0 : Qe[je][1]
    }, BQ.prototype.has = function(ee) {
      return qQ(this.__data__, ee) > -1
    }, BQ.prototype.set = function(ee, Qe) {
      var je = this.__data__,
        le = qQ(je, ee);
      return le < 0 ? je.push([ee, Qe]) : je[le][1] = Qe, this
    }, zQ.prototype.clear = function() {
      this.__data__ = {
        hash: new tQ,
        map: new(fQ || BQ),
        string: new tQ
      }
    }, zQ.prototype.delete = function(ee) {
      return IQ(this, ee).delete(ee)
    }, zQ.prototype.get = function(ee) {
      return IQ(this, ee).get(ee)
    }, zQ.prototype.has = function(ee) {
      return IQ(this, ee).has(ee)
    }, zQ.prototype.set = function(ee, Qe) {
      return IQ(this, ee).set(ee, Qe), this
    }, LQ.prototype.clear = function() {
      this.__data__ = new BQ
    }, LQ.prototype.delete = function(ee) {
      return this.__data__.delete(ee)
    }, LQ.prototype.get = function(ee) {
      return this.__data__.get(ee)
    }, LQ.prototype.has = function(ee) {
      return this.__data__.has(ee)
    }, LQ.prototype.set = function(ee, Qe) {
      var je = this.__data__;
      if (je instanceof BQ) {
        var le = je.__data__;
        if (!fQ || le.length < 199) return le.push([ee, Qe]), this;
        je = this.__data__ = new zQ(le)
      }
      return je.set(ee, Qe), this
    };
    var sQ = KQ ? Xe(KQ, Object) : function() {
        return []
      },
      bQ = function(ee) {
        return jQ.call(ee)
      };

    function dQ(ee, Qe) {
      return !!(Qe = null == Qe ? Me : Qe) && ("number" == typeof ee || Ue.test(ee)) && ee > -1 && ee % 1 == 0 && ee < Qe
    }

    function kQ(ee) {
      var Qe = ee && ee.constructor;
      return ee === ("function" == typeof Qe && Qe.prototype || ue)
    }

    function OQ(ee) {
      if (null != ee) {
        try {
          return eQ.call(ee)
        } catch (Qe) {}
        try {
          return ee + ""
        } catch (Qe) {}
      }
      return ""
    }

    function XQ(ee, Qe) {
      return ee === Qe || ee !== ee && Qe !== Qe
    }(wQ && bQ(new wQ(new ArrayBuffer(1))) != ce || fQ && bQ(new fQ) != oe || NQ && bQ(NQ.resolve()) != Ae || PQ && bQ(new PQ) != fe || mQ && bQ(new mQ) != me) && (bQ = function(ee) {
      var Qe = jQ.call(ee),
        je = Qe == ie ? ee.constructor : void 0,
        le = je ? OQ(je) : void 0;
      if (le) switch (le) {
        case cQ:
          return ce;
        case vQ:
          return oe;
        case SQ:
          return Ae;
        case hQ:
          return fe;
        case GQ:
          return me
      }
      return Qe
    });
    var xQ = Array.isArray;

    function EQ(ee) {
      return null != ee && function(ee) {
        return "number" == typeof ee && ee > -1 && ee % 1 == 0 && ee <= Me
      }(ee.length) && !uQ(ee)
    }
    var VQ = iQ || function() {
      return !1
    };

    function uQ(ee) {
      var Qe = ZQ(ee) ? jQ.call(ee) : "";
      return Qe == Ye || Qe == re
    }

    function ZQ(ee) {
      var Qe = typeof ee;
      return !!ee && ("object" == Qe || "function" == Qe)
    }

    function DQ(ee) {
      return EQ(ee) ? TQ(ee) : function(ee) {
        if (!kQ(ee)) return AQ(ee);
        var Qe = [];
        for (var je in Object(ee)) QQ.call(ee, je) && "constructor" != je && Qe.push(je);
        return Qe
      }(ee)
    }
    ee.exports = function(ee) {
      return JQ(ee, !0, !0)
    }
  },
  42330: ee => {
    function Qe(ee, Qe, je) {
      for (var le = ee.length, Me = -1 / 0, ae = 1 / 0, Re = 0; Re < le; Re++) {
        var ne = (je[0][Re] - ee[Re]) / Qe[Re],
          Ye = (je[1][Re] - ee[Re]) / Qe[Re];
        if (ne > Ye) {
          var re = ne;
          ne = Ye, Ye = re
        }
        if (Ye < Me || ne > ae) return 1 / 0;
        ne > Me && (Me = ne), Ye < ae && (ae = Ye)
      }
      return Me > ae ? 1 / 0 : Me
    }
    ee.exports = function(ee, je, le, Me) {
      var ae = Qe(je, le, Me);
      if (ae === 1 / 0) ee = null;
      else {
        ee = ee || [];
        for (var Re = 0; Re < je.length; Re++) ee[Re] = je[Re] + le[Re] * ae
      }
      return ee
    }, ee.exports.distance = Qe
  },
  41573: (ee, Qe, je) => {
    var le = je(41582);

    function Me(ee) {
      for (var Qe, je, Me = 0, ae = ee.length, Re = 0; Re < ee.length;) {
        for (Qe = ee[Re], je = 0; Re < ae && ee[Re] === Qe;) ++Re, ++je;
        Me += le.log2(je) / 7 | 0, Me += le.log2(Qe >>> 0) / 7 | 0, Me += 2
      }
      return Me
    }
    Qe.size = Me, Qe.encode = function(ee, Qe) {
      Qe || (Qe = new Uint8Array(Me(ee)));
      for (var je, le, ae = 0, Re = Qe.length, ne = 0; ne < ee.length;) {
        for (je = ee[ne], le = 0; ne < ee.length && ee[ne] === je;) ++ne, ++le;
        for (; ae < Re && le >= 128;) Qe[ae++] = 128 + (127 & le), le >>>= 7;
        if (ae >= Re) throw new Error("RLE buffer overflow");
        for (Qe[ae++] = le, je >>>= 0; ae < Re && je >= 128;) Qe[ae++] = 128 + (127 & je), je >>>= 7;
        if (ae >= Re) throw new Error("RLE buffer overflow");
        Qe[ae++] = je
      }
      return Qe
    }, Qe.decode = function(ee, Qe) {
      for (var je, le, Me, ae, Re = Qe.length, ne = ee.length, Ye = 0, re = 0; re < ne;) {
        for (je = 0, le = 0; re < ne && ee[re] >= 128;) je += (127 & ee[re++]) << le, le += 7;
        if (je += ee[re++] << le, re >= ne) throw new Error("RLE buffer underrun");
        if (Ye + je > Re) throw new Error("Chunk buffer overflow");
        for (Me = 0, le = 0; re < ne && ee[re] >= 128;) Me += (127 & ee[re++]) << le, le += 7;
        if (re >= ne) throw new Error("RLE buffer underrun");
        for (Me += ee[re++] << le, ae = 0; ae < je; ++ae) Qe[Ye++] = Me
      }
      return Qe
    }
  },
  41582: (ee, Qe) => {
    function je(ee) {
      var Qe = 32;
      return (ee &= -ee) && Qe--, 65535 & ee && (Qe -= 16), 16711935 & ee && (Qe -= 8), 252645135 & ee && (Qe -= 4), 858993459 & ee && (Qe -= 2), 1431655765 & ee && (Qe -= 1), Qe
    }
    Qe.INT_BITS = 32, Qe.INT_MAX = 2147483647, Qe.INT_MIN = -1 << 31, Qe.sign = function(ee) {
      return (ee > 0) - (ee < 0)
    }, Qe.abs = function(ee) {
      var Qe = ee >> 31;
      return (ee ^ Qe) - Qe
    }, Qe.min = function(ee, Qe) {
      return Qe ^ (ee ^ Qe) & -(ee < Qe)
    }, Qe.max = function(ee, Qe) {
      return ee ^ (ee ^ Qe) & -(ee < Qe)
    }, Qe.isPow2 = function(ee) {
      return !(ee & ee - 1) && !!ee
    }, Qe.log2 = function(ee) {
      var Qe, je;
      return Qe = (ee > 65535) << 4, Qe |= je = ((ee >>>= Qe) > 255) << 3, Qe |= je = ((ee >>>= je) > 15) << 2, (Qe |= je = ((ee >>>= je) > 3) << 1) | (ee >>>= je) >> 1
    }, Qe.log10 = function(ee) {
      return ee >= 1e9 ? 9 : ee >= 1e8 ? 8 : ee >= 1e7 ? 7 : ee >= 1e6 ? 6 : ee >= 1e5 ? 5 : ee >= 1e4 ? 4 : ee >= 1e3 ? 3 : ee >= 100 ? 2 : ee >= 10 ? 1 : 0
    }, Qe.popCount = function(ee) {
      return 16843009 * ((ee = (858993459 & (ee -= ee >>> 1 & 1431655765)) + (ee >>> 2 & 858993459)) + (ee >>> 4) & 252645135) >>> 24
    }, Qe.countTrailingZeros = je, Qe.nextPow2 = function(ee) {
      return ee += 0 === ee, --ee, ee |= ee >>> 1, ee |= ee >>> 2, ee |= ee >>> 4, ee |= ee >>> 8, (ee |= ee >>> 16) + 1
    }, Qe.prevPow2 = function(ee) {
      return ee |= ee >>> 1, ee |= ee >>> 2, ee |= ee >>> 4, ee |= ee >>> 8, (ee |= ee >>> 16) - (ee >>> 1)
    }, Qe.parity = function(ee) {
      return ee ^= ee >>> 16, ee ^= ee >>> 8, ee ^= ee >>> 4, 27030 >>> (ee &= 15) & 1
    };
    var le = new Array(256);
    ! function(ee) {
      for (var Qe = 0; Qe < 256; ++Qe) {
        var je = Qe,
          le = Qe,
          Me = 7;
        for (je >>>= 1; je; je >>>= 1) le <<= 1, le |= 1 & je, --Me;
        ee[Qe] = le << Me & 255
      }
    }(le), Qe.reverse = function(ee) {
      return le[255 & ee] << 24 | le[ee >>> 8 & 255] << 16 | le[ee >>> 16 & 255] << 8 | le[ee >>> 24 & 255]
    }, Qe.interleave2 = function(ee, Qe) {
      return (ee = 1431655765 & ((ee = 858993459 & ((ee = 252645135 & ((ee = 16711935 & ((ee &= 65535) | ee << 8)) | ee << 4)) | ee << 2)) | ee << 1)) | (Qe = 1431655765 & ((Qe = 858993459 & ((Qe = 252645135 & ((Qe = 16711935 & ((Qe &= 65535) | Qe << 8)) | Qe << 4)) | Qe << 2)) | Qe << 1)) << 1
    }, Qe.deinterleave2 = function(ee, Qe) {
      return (ee = 65535 & ((ee = 16711935 & ((ee = 252645135 & ((ee = 858993459 & ((ee = ee >>> Qe & 1431655765) | ee >>> 1)) | ee >>> 2)) | ee >>> 4)) | ee >>> 16)) << 16 >> 16
    }, Qe.interleave3 = function(ee, Qe, je) {
      return ee = 1227133513 & ((ee = 3272356035 & ((ee = 251719695 & ((ee = 4278190335 & ((ee &= 1023) | ee << 16)) | ee << 8)) | ee << 4)) | ee << 2), (ee |= (Qe = 1227133513 & ((Qe = 3272356035 & ((Qe = 251719695 & ((Qe = 4278190335 & ((Qe &= 1023) | Qe << 16)) | Qe << 8)) | Qe << 4)) | Qe << 2)) << 1) | (je = 1227133513 & ((je = 3272356035 & ((je = 251719695 & ((je = 4278190335 & ((je &= 1023) | je << 16)) | je << 8)) | je << 4)) | je << 2)) << 2
    }, Qe.deinterleave3 = function(ee, Qe) {
      return (ee = 1023 & ((ee = 4278190335 & ((ee = 251719695 & ((ee = 3272356035 & ((ee = ee >>> Qe & 1227133513) | ee >>> 2)) | ee >>> 4)) | ee >>> 8)) | ee >>> 16)) << 22 >> 22
    }, Qe.nextCombination = function(ee) {
      var Qe = ee | ee - 1;
      return Qe + 1 | (~Qe & -~Qe) - 1 >>> je(ee) + 1
    }
  },
  41040: (ee, Qe, je) => {
    je.d(Qe, {
      Color3: () => le.d,
      e: () => le.h
    });
    var le = je(41046);
    (0, le.j)()
  },
  41610: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me
    });
    var le = je(41618);
    class Me {
      static GetPlanes(ee) {
        const Qe = [];
        for (let je = 0; je < 6; je++) Qe.push(new le.c(0, 0, 0, 0));
        return Me.GetPlanesToRef(ee, Qe), Qe
      }
      static GetNearPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] + je[2], Qe.normal.y = je[7] + je[6], Qe.normal.z = je[11] + je[10], Qe.d = je[15] + je[14], Qe.normalize()
      }
      static GetFarPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] - je[2], Qe.normal.y = je[7] - je[6], Qe.normal.z = je[11] - je[10], Qe.d = je[15] - je[14], Qe.normalize()
      }
      static GetLeftPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] + je[0], Qe.normal.y = je[7] + je[4], Qe.normal.z = je[11] + je[8], Qe.d = je[15] + je[12], Qe.normalize()
      }
      static GetRightPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] - je[0], Qe.normal.y = je[7] - je[4], Qe.normal.z = je[11] - je[8], Qe.d = je[15] - je[12], Qe.normalize()
      }
      static GetTopPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] - je[1], Qe.normal.y = je[7] - je[5], Qe.normal.z = je[11] - je[9], Qe.d = je[15] - je[13], Qe.normalize()
      }
      static GetBottomPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] + je[1], Qe.normal.y = je[7] + je[5], Qe.normal.z = je[11] + je[9], Qe.d = je[15] + je[13], Qe.normalize()
      }
      static GetPlanesToRef(ee, Qe) {
        Me.GetNearPlaneToRef(ee, Qe[0]), Me.GetFarPlaneToRef(ee, Qe[1]), Me.GetLeftPlaneToRef(ee, Qe[2]), Me.GetRightPlaneToRef(ee, Qe[3]), Me.GetTopPlaneToRef(ee, Qe[4]), Me.GetBottomPlaneToRef(ee, Qe[5])
      }
      static IsPointInFrustum(ee, Qe) {
        for (let je = 0; je < 6; je++)
          if (Qe[je].dotCoordinate(ee) < 0) return !1;
        return !0
      }
    }
  },
  41618: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me
    });
    var le = je(40916);
    class Me {
      constructor(ee, Qe, je, Me) {
        this.normal = new le.q(ee, Qe, je), this.d = Me
      }
      XRe() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Me(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let Qe = 0;
        return 0 !== ee && (Qe = 1 / ee), this.normal.x *= Qe, this.normal.y *= Qe, this.normal.z *= Qe, this.d *= Qe, this
      }
      transform(ee) {
        const Qe = Me._TmpMatrix;
        ee.invertToRef(Qe);
        const je = Qe.m,
          le = this.normal.x,
          ae = this.normal.y,
          Re = this.normal.z,
          ne = this.d,
          Ye = le * je[0] + ae * je[1] + Re * je[2] + ne * je[3],
          re = le * je[4] + ae * je[5] + Re * je[6] + ne * je[7],
          oe = le * je[8] + ae * je[9] + Re * je[10] + ne * je[11],
          Ke = le * je[12] + ae * je[13] + Re * je[14] + ne * je[15];
        return new Me(Ye, re, oe, Ke)
      }
      dotCoordinate(ee) {
        return this.normal.x * ee.x + this.normal.y * ee.y + this.normal.z * ee.z + this.d
      }
      copyFromPoints(ee, Qe, je) {
        const le = Qe.x - ee.x,
          Me = Qe.y - ee.y,
          ae = Qe.z - ee.z,
          Re = je.x - ee.x,
          ne = je.y - ee.y,
          Ye = je.z - ee.z,
          re = Me * Ye - ae * ne,
          oe = ae * Re - le * Ye,
          Ke = le * ne - Me * Re,
          ie = Math.sqrt(re * re + oe * oe + Ke * Ke);
        let Ae;
        return Ae = 0 !== ie ? 1 / ie : 0, this.normal.x = re * Ae, this.normal.y = oe * Ae, this.normal.z = Ke * Ae, this.d = -(this.normal.x * ee.x + this.normal.y * ee.y + this.normal.z * ee.z), this
      }
      isFrontFacingTo(ee, Qe) {
        return le.q.Dot(this.normal, ee) <= Qe
      }
      signedDistanceTo(ee) {
        return le.q.Dot(ee, this.normal) + this.d
      }
      static FromArray(ee) {
        return new Me(ee[0], ee[1], ee[2], ee[3])
      }
      static FromPoints(ee, Qe, je) {
        const le = new Me(0, 0, 0, 0);
        return le.copyFromPoints(ee, Qe, je), le
      }
      static FromPositionAndNormal(ee, Qe) {
        const je = new Me(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ee, Qe, je)
      }
      static FromPositionAndNormalToRef(ee, Qe, je) {
        return je.normal.fC(Qe), je.normal.normalize(), je.d = -ee.dot(je.normal), je
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ee, Qe, je) {
        const Me = -(Qe.x * ee.x + Qe.y * ee.y + Qe.z * ee.z);
        return le.q.Dot(je, Qe) + Me
      }
    }
    Me._TmpMatrix = le.b.Identity()
  },
  40907: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      Matrix: () => le.b,
      Quaternion: () => le.f,
      RegisterMathVector: () => le.j,
      TmpVectors: () => le.m,
      Vector2: () => le.o,
      Qf: () => le.q,
      Vector4: () => le.u
    });
    var le = je(40916);
    (0, le.j)()
  },
  41958: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le
    });
    class le {
      constructor(ee, Qe, je, le) {
        this.x = ee, this.y = Qe, this.width = je, this.height = le
      }
      toGlobal(ee, Qe) {
        return new le(this.x * ee, this.y * Qe, this.width * ee, this.height * Qe)
      }
      toGlobalToRef(ee, Qe, je) {
        return je.x = this.x * ee, je.y = this.y * Qe, je.width = this.width * ee, je.height = this.height * Qe, this
      }
      clone() {
        return new le(this.x, this.y, this.width, this.height)
      }
    }
  },
  41789: (ee, Qe, je) => {
    function le() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ee => {
        const Qe = 16 * Math.random() | 0;
        return ("x" === ee ? Qe : 3 & Qe | 8).toString(16)
      }))
    }
    je.d(Qe, {
      d: () => le
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);