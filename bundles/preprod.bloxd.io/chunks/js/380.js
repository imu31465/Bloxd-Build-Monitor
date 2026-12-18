export const id = 380;
export const ids = [379, 380];
export const modules = {
  55613: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      _DDSTextureLoader: () => ye
    });
    var Me = Ne(43107),
      qe = Ne(55590);
    class ye {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(ee, Pe, Ne, ye) {
        const Ye = Pe.IH();
        let te, le = !1,
          se = 1e3;
        if (Array.isArray(ee))
          for (let Me = 0; Me < ee.length; Me++) {
            const Ne = ee[Me];
            te = qe.DDSTools.GetDDSInfo(Ne), Pe.width = te.width, Pe.height = te.height, le = (te.isRGB || te.isLuminance || te.mipmapCount > 1) && Pe.generateMipMaps, Ye._unpackFlipY(te.isCompressed), qe.DDSTools.UploadDDSLevels(Ye, Pe, Ne, te, le, 6, -1, Me), te.isFourCC || 1 !== te.mipmapCount ? se = te.mipmapCount - 1 : Ye.generateMipMapsForCubemap(Pe)
          } else {
            const ye = ee;
            te = qe.DDSTools.GetDDSInfo(ye), Pe.width = te.width, Pe.height = te.height, Ne && (te.sphericalPolynomial = new Me.e), le = (te.isRGB || te.isLuminance || te.mipmapCount > 1) && Pe.generateMipMaps, Ye._unpackFlipY(te.isCompressed), qe.DDSTools.UploadDDSLevels(Ye, Pe, ye, te, le, 6), te.isFourCC || 1 !== te.mipmapCount ? se = te.mipmapCount - 1 : Ye.generateMipMapsForCubemap(Pe, !1)
          }
        Ye._setCubeMapTextureParams(Pe, le, se), Pe.isReady = !0, Pe.onLoadedObservable.notifyObservers(Pe), Pe.onLoadedObservable.clear(), ye && ye({
          isDDS: !0,
          width: Pe.width,
          info: te,
          data: ee,
          texture: Pe
        })
      }
      loadData(ee, Pe, Ne) {
        const Me = qe.DDSTools.GetDDSInfo(ee),
          ye = (Me.isRGB || Me.isLuminance || Me.mipmapCount > 1) && Pe.generateMipMaps && Math.max(Me.width, Me.height) >> Me.mipmapCount - 1 === 1;
        Ne(Me.width, Me.height, ye, Me.isFourCC, (() => {
          qe.DDSTools.UploadDDSLevels(Pe.IH(), Pe, ee, Me, ye, 1)
        }))
      }
    }
  },
  55599: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => se
    });
    var Me = Ne(43110),
      qe = Ne(43127),
      ye = Ne(43107),
      Ye = Ne(43117),
      te = Ne(43184);
    class le {
      constructor(ee, Pe, Ne, Me) {
        this.name = ee, this.worldAxisForNormal = Pe, this.worldAxisForFileX = Ne, this.worldAxisForFileY = Me
      }
    }
    class se {
      static _NearestPow2Floor(ee) {
        return ee <= 1 ? 1 : 1 << Math.floor(Math.log2(ee))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ee) {
        if (!ee.isCube) return null;
        ee.W4()?.IH().flushFramebuffer();
        const Pe = ee.getSize().width,
          Ne = ee._sphericalPolynomialTargetSize,
          Me = Ne > 0 ? this._NearestPow2Floor(Ne) : 0,
          qe = !ee.noMipmap && !0 === ee._texture?.generateMipMaps,
          ye = Me > 0 && Me < Pe && qe,
          Ye = ye ? Math.max(0, Math.round(Math.log2(Pe / Me))) : 0,
          te = ye ? Math.max(1, Math.floor(Pe / Math.pow(2, Ye))) : Pe,
          le = ee.readPixels(0, Ye, void 0, !1),
          se = ee.readPixels(1, Ye, void 0, !1);
        let Qe, xe;
        ee.isRenderTarget ? (Qe = ee.readPixels(3, Ye, void 0, !1), xe = ee.readPixels(2, Ye, void 0, !1)) : (Qe = ee.readPixels(2, Ye, void 0, !1), xe = ee.readPixels(3, Ye, void 0, !1));
        const Re = ee.readPixels(4, Ye, void 0, !1),
          Le = ee.readPixels(5, Ye, void 0, !1),
          me = ee.gammaSpace,
          he = Me > 0 && Me < Pe && !ye;
        return new Promise((ee => {
          Promise.all([se, le, Qe, xe, Re, Le]).then((Ne => {
            let [qe, ye, Ye, le, se, Qe] = Ne, xe = te;
            if (he) {
              const ee = 4;
              qe = this._DownsampleFace(qe, Pe, Me, ee), ye = this._DownsampleFace(ye, Pe, Me, ee), Ye = this._DownsampleFace(Ye, Pe, Me, ee), le = this._DownsampleFace(le, Pe, Me, ee), se = this._DownsampleFace(se, Pe, Me, ee), Qe = this._DownsampleFace(Qe, Pe, Me, ee), xe = Me
            }
            const Re = {
              size: xe,
              right: ye,
              left: qe,
              up: Ye,
              down: le,
              front: se,
              back: Qe,
              format: 5,
              type: qe instanceof Float32Array ? 1 : 0,
              gammaSpace: me
            };
            ee(this.ConvertCubeMapToSphericalPolynomial(Re))
          }))
        }))
      }
      static _AreaElement(ee, Pe) {
        return Math.atan2(ee * Pe, Math.sqrt(ee * ee + Pe * Pe + 1))
      }
      static _DownsampleFace(ee, Pe, Ne, Me) {
        const qe = ee instanceof Float32Array ? ee : Float32Array.from(ee),
          ye = Ne * Ne * Me,
          Ye = new Float32Array(ye),
          te = Pe / Ne,
          le = 1 / (te * te);
        for (let Qe = 0; Qe < Ne; Qe++) {
          const ee = Math.floor(Qe * te),
            ye = Math.floor((Qe + 1) * te);
          for (let se = 0; se < Ne; se++) {
            const xe = Math.floor(se * te),
              Re = Math.floor((se + 1) * te),
              Le = (Qe * Ne + se) * Me;
            for (let Ne = 0; Ne < Me; Ne++) {
              let te = 0;
              for (let Ye = ee; Ye < ye; Ye++)
                for (let ee = xe; ee < Re; ee++) te += qe[(Ye * Pe + ee) * Me + Ne];
              Ye[Le + Ne] = te * le
            }
          }
        }
        if (ee instanceof Float32Array) return Ye;
        const se = new(0, ee.constructor)(ye);
        for (let Qe = 0; Qe < ye; Qe++) se[Qe] = Ye[Qe] + .5 | 0;
        return se
      }
      static ConvertCubeMapToSphericalPolynomial(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Ne = Pe > 0 ? this._NearestPow2Floor(Pe) : 0;
        if (Ne > 0 && ee.size > Ne) {
          const Pe = 5 === ee.format ? 4 : 3,
            Me = ["right", "left", "up", "down", "front", "back"],
            qe = {};
          for (const ye of Me) qe[ye] = this._DownsampleFace(ee[ye], ee.size, Ne, Pe);
          ee = {
            ...ee,
            ...qe,
            size: Ne
          }
        }
        const Me = new ye.c;
        let le = 0;
        const se = 2 / ee.size,
          Qe = se,
          xe = .5 * se,
          Re = xe - 1;
        for (let ye = 0; ye < 6; ye++) {
          const Pe = this._FileFaces[ye],
            Ne = ee[Pe.name];
          let Le = Re;
          const me = 5 === ee.format ? 4 : 3;
          for (let ye = 0; ye < ee.size; ye++) {
            let he = Re;
            for (let Qe = 0; Qe < ee.size; Qe++) {
              const Re = Pe.worldAxisForFileX.scale(he).add(Pe.worldAxisForFileY.scale(Le)).add(Pe.worldAxisForNormal);
              Re.normalize();
              const ue = this._AreaElement(he - xe, Le - xe) - this._AreaElement(he - xe, Le + xe) - this._AreaElement(he + xe, Le - xe) + this._AreaElement(he + xe, Le + xe);
              let He = Ne[ye * ee.size * me + Qe * me + 0],
                Xe = Ne[ye * ee.size * me + Qe * me + 1],
                de = Ne[ye * ee.size * me + Qe * me + 2];
              isNaN(He) && (He = 0), isNaN(Xe) && (Xe = 0), isNaN(de) && (de = 0), 0 === ee.type && (He /= 255, Xe /= 255, de /= 255), ee.gammaSpace && (He = Math.pow((0, qe.d)(He), Ye.i), Xe = Math.pow((0, qe.d)(Xe), Ye.i), de = Math.pow((0, qe.d)(de), Ye.i));
              const Ve = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ee = Math.max(He, Xe, de);
                if (ee > Ve) {
                  const Pe = Ve / ee;
                  He *= Pe, Xe *= Pe, de *= Pe
                }
              } else He = (0, qe.d)(He, 0, Ve), Xe = (0, qe.d)(Xe, 0, Ve), de = (0, qe.d)(de, 0, Ve);
              const Fe = new te.d(He, Xe, de);
              Me.addLight(Re, Fe, ue), le += ue, he += se
            }
            Le += Qe
          }
        }
        const Le = 6 * (4 * Math.PI) / 6 / le;
        return Me.scaleInPlace(Le), Me.convertIncidentRadianceToIrradiance(), Me.convertIrradianceToLambertianRadiance(), ye.e.FromHarmonics(Me)
      }
    }
    se._FileFaces = [new le("right", new Me.q(1, 0, 0), new Me.q(0, 0, -1), new Me.q(0, -1, 0)), new le("left", new Me.q(-1, 0, 0), new Me.q(0, 0, 1), new Me.q(0, -1, 0)), new le("up", new Me.q(0, 1, 0), new Me.q(1, 0, 0), new Me.q(0, 0, 1)), new le("down", new Me.q(0, -1, 0), new Me.q(1, 0, 0), new Me.q(0, 0, -1)), new le("front", new Me.q(0, 0, 1), new Me.q(1, 0, 0), new Me.q(0, -1, 0)), new le("back", new Me.q(0, 0, -1), new Me.q(-1, 0, 0), new Me.q(0, -1, 0))], se.MAX_HDRI_VALUE = 4096, se.PRESERVE_CLAMPED_COLORS = !1
  },
  55590: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      DDSTools: () => me
    });
    var Me = Ne(43127),
      qe = Ne(42956),
      ye = Ne(55599),
      Ye = Ne(43220);
    const te = 131072,
      le = 131072;

    function se(ee) {
      return ee.charCodeAt(0) + (ee.charCodeAt(1) << 8) + (ee.charCodeAt(2) << 16) + (ee.charCodeAt(3) << 24)
    }
    const Qe = se("DXT1"),
      xe = se("DXT3"),
      Re = se("DXT5"),
      Le = se("DX10");
    class me {
      static GetDDSInfo(ee) {
        const Pe = new Int32Array(ee.buffer, ee.byteOffset, 31),
          Ne = new Int32Array(ee.buffer, ee.byteOffset, 35);
        let Me = 1;
        Pe[2] & te && (Me = Math.max(1, Pe[7]));
        const qe = Pe[21],
          ye = qe === Le ? Ne[32] : 0;
        let Ye = 0;
        switch (qe) {
          case 113:
            Ye = 2;
            break;
          case 116:
            Ye = 1;
            break;
          case Le:
            if (10 === ye) {
              Ye = 2;
              break
            }
            if (2 === ye) {
              Ye = 1;
              break
            }
        }
        return {
          width: Pe[4],
          height: Pe[3],
          mipmapCount: Me,
          isFourCC: 4 === (4 & Pe[20]),
          isRGB: 64 === (64 & Pe[20]),
          isLuminance: (Pe[20] & le) === le,
          isCube: 512 === (512 & Pe[28]),
          isCompressed: qe === Qe || qe === xe || qe === Re,
          dxgiFormat: ye,
          textureType: Ye
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(ee, Pe, Ne, Me, qe, ye) {
        const te = new Float32Array(Me),
          le = new Uint16Array(qe, Ne);
        let se = 0;
        for (let Qe = 0; Qe < Pe; Qe++)
          for (let Pe = 0; Pe < ee; Pe++) {
            const Ne = 4 * (Pe + Qe * ee);
            te[se] = (0, Ye.d)(le[Ne]), te[se + 1] = (0, Ye.d)(le[Ne + 1]), te[se + 2] = (0, Ye.d)(le[Ne + 2]), me.StoreLODInAlphaChannel ? te[se + 3] = ye : te[se + 3] = (0, Ye.d)(le[Ne + 3]), se += 4
          }
        return te
      }
      static _GetHalfFloatRGBAArrayBuffer(ee, Pe, Ne, Me, qe, ye) {
        if (me.StoreLODInAlphaChannel) {
          const te = new Uint16Array(Me),
            le = new Uint16Array(qe, Ne);
          let se = 0;
          for (let Ne = 0; Ne < Pe; Ne++)
            for (let Pe = 0; Pe < ee; Pe++) {
              const Me = 4 * (Pe + Ne * ee);
              te[se] = le[Me], te[se + 1] = le[Me + 1], te[se + 2] = le[Me + 2], te[se + 3] = (0, Ye.j)(ye), se += 4
            }
          return te
        }
        return new Uint16Array(qe, Ne, Me)
      }
      static _GetFloatRGBAArrayBuffer(ee, Pe, Ne, Me, qe, ye) {
        if (me.StoreLODInAlphaChannel) {
          const Ye = new Float32Array(Me),
            te = new Float32Array(qe, Ne);
          let le = 0;
          for (let Ne = 0; Ne < Pe; Ne++)
            for (let Pe = 0; Pe < ee; Pe++) {
              const Me = 4 * (Pe + Ne * ee);
              Ye[le] = te[Me], Ye[le + 1] = te[Me + 1], Ye[le + 2] = te[Me + 2], Ye[le + 3] = ye, le += 4
            }
          return Ye
        }
        return new Float32Array(qe, Ne, Me)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(ee, Pe, Ne, Me, qe, ye) {
        const te = new Uint16Array(Me),
          le = new Float32Array(qe, Ne);
        let se = 0;
        for (let Qe = 0; Qe < Pe; Qe++)
          for (let Pe = 0; Pe < ee; Pe++) te[se] = (0, Ye.j)(le[se]), te[se + 1] = (0, Ye.j)(le[se + 1]), te[se + 2] = (0, Ye.j)(le[se + 2]), me.StoreLODInAlphaChannel ? te[se + 3] = (0, Ye.j)(ye) : te[se + 3] = (0, Ye.j)(le[se + 3]), se += 4;
        return te
      }
      static _GetFloatAsUIntRGBAArrayBuffer(ee, Pe, Ne, qe, ye, Ye) {
        const te = new Uint8Array(qe),
          le = new Float32Array(ye, Ne);
        let se = 0;
        for (let Qe = 0; Qe < Pe; Qe++)
          for (let Pe = 0; Pe < ee; Pe++) {
            const Ne = 4 * (Pe + Qe * ee);
            te[se] = 255 * (0, Me.d)(le[Ne]), te[se + 1] = 255 * (0, Me.d)(le[Ne + 1]), te[se + 2] = 255 * (0, Me.d)(le[Ne + 2]), me.StoreLODInAlphaChannel ? te[se + 3] = Ye : te[se + 3] = 255 * (0, Me.d)(le[Ne + 3]), se += 4
          }
        return te
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(ee, Pe, Ne, qe, ye, te) {
        const le = new Uint8Array(qe),
          se = new Uint16Array(ye, Ne);
        let Qe = 0;
        for (let xe = 0; xe < Pe; xe++)
          for (let Pe = 0; Pe < ee; Pe++) {
            const Ne = 4 * (Pe + xe * ee);
            le[Qe] = 255 * (0, Me.d)((0, Ye.d)(se[Ne])), le[Qe + 1] = 255 * (0, Me.d)((0, Ye.d)(se[Ne + 1])), le[Qe + 2] = 255 * (0, Me.d)((0, Ye.d)(se[Ne + 2])), me.StoreLODInAlphaChannel ? le[Qe + 3] = te : le[Qe + 3] = 255 * (0, Me.d)((0, Ye.d)(se[Ne + 3])), Qe += 4
          }
        return le
      }
      static _GetRGBAArrayBuffer(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
        const se = new Uint8Array(Me),
          Qe = new Uint8Array(qe, Ne);
        let xe = 0;
        for (let Re = 0; Re < Pe; Re++)
          for (let Pe = 0; Pe < ee; Pe++) {
            const Ne = 4 * (Pe + Re * ee);
            se[xe] = Qe[Ne + ye], se[xe + 1] = Qe[Ne + Ye], se[xe + 2] = Qe[Ne + te], se[xe + 3] = Qe[Ne + le], xe += 4
          }
        return se
      }
      static _ExtractLongWordOrder(ee) {
        return 0 === ee || 255 === ee || -16777216 === ee ? 0 : 1 + me._ExtractLongWordOrder(ee >> 8)
      }
      static _GetRGBArrayBuffer(ee, Pe, Ne, Me, qe, ye, Ye, te) {
        const le = new Uint8Array(Me),
          se = new Uint8Array(qe, Ne);
        let Qe = 0;
        for (let xe = 0; xe < Pe; xe++)
          for (let Pe = 0; Pe < ee; Pe++) {
            const Ne = 3 * (Pe + xe * ee);
            le[Qe] = se[Ne + ye], le[Qe + 1] = se[Ne + Ye], le[Qe + 2] = se[Ne + te], Qe += 3
          }
        return le
      }
      static _GetLuminanceArrayBuffer(ee, Pe, Ne, Me, qe) {
        const ye = new Uint8Array(Me),
          Ye = new Uint8Array(qe, Ne);
        let te = 0;
        for (let le = 0; le < Pe; le++)
          for (let Pe = 0; Pe < ee; Pe++) {
            const Ne = Pe + le * ee;
            ye[te] = Ye[Ne], te++
          }
        return ye
      }
      static UploadDDSLevels(ee, Pe, Ne, Me, Ye, le) {
        let se = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          he = arguments.length > 7 ? arguments[7] : void 0,
          ue = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          He = null;
        Me.sphericalPolynomial && (He = []);
        const Xe = !!ee.getCaps().s3tc;
        Pe.generateMipMaps = Ye;
        const de = new Int32Array(Ne.buffer, Ne.byteOffset, 31);
        let Ve, Fe, Se, Ze, je, Ke, ze, We = 0,
          ke = 0,
          De = 1;
        if (542327876 !== de[0]) return void qe.c.Error("Invalid magic number in DDS header");
        if (!Me.isFourCC && !Me.isRGB && !Me.isLuminance) return void qe.c.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (Me.isCompressed && !Xe) return void qe.c.Error("Compressed textures are not supported on this platform.");
        let Je = de[22];
        Ze = de[1] + 4;
        let ve = !1;
        if (Me.isFourCC) switch (Ve = de[21], Ve) {
          case Qe:
            De = 8, ke = 33777;
            break;
          case xe:
            De = 16, ke = 33778;
            break;
          case Re:
            De = 16, ke = 33779;
            break;
          case 113:
            ve = !0, Je = 64;
            break;
          case 116:
            ve = !0, Je = 128;
            break;
          case Le: {
            Ze += 20;
            let ee = !1;
            switch (Me.dxgiFormat) {
              case 10:
                ve = !0, Je = 64, ee = !0;
                break;
              case 2:
                ve = !0, Je = 128, ee = !0;
                break;
              case 88:
                Me.isRGB = !0, Me.isFourCC = !1, Je = 32, ee = !0
            }
            if (ee) break
          }
          default:
            return void qe.c.Error(["Unsupported FourCC code:", (pe = Ve, String.fromCharCode(255 & pe, pe >> 8 & 255, pe >> 16 & 255, pe >> 24 & 255))])
        }
        var pe;
        const Ae = me._ExtractLongWordOrder(de[23]),
          ne = me._ExtractLongWordOrder(de[24]),
          Ue = me._ExtractLongWordOrder(de[25]),
          we = me._ExtractLongWordOrder(de[26]);
        ve && (ke = ee._getRGBABufferInternalSizedFormat(Me.textureType)), Ke = 1, de[2] & te && !1 !== Ye && (Ke = Math.max(1, de[7]));
        const Ee = he || 0,
          Te = ee.getCaps();
        for (let qe = Ee; qe < le; qe++) {
          for (Fe = de[4], Se = de[3], ze = 0; ze < Ke; ++ze) {
            if (-1 === se || se === ze) {
              const ye = -1 === se ? ze : 0;
              if (!Me.isCompressed && Me.isFourCC) {
                Pe.format = 5, We = Fe * Se * 4;
                let Me = null;
                if (ee._badOS || ee._badDesktopOS || !Te.textureHalfFloat && !Te.textureFloat) 128 === Je ? (Me = me._GetFloatAsUIntRGBAArrayBuffer(Fe, Se, Ne.byteOffset + Ze, We, Ne.buffer, ye), He && 0 == ye && He.push(me._GetFloatRGBAArrayBuffer(Fe, Se, Ne.byteOffset + Ze, We, Ne.buffer, ye))) : 64 === Je && (Me = me._GetHalfFloatAsUIntRGBAArrayBuffer(Fe, Se, Ne.byteOffset + Ze, We, Ne.buffer, ye), He && 0 == ye && He.push(me._GetHalfFloatAsFloatRGBAArrayBuffer(Fe, Se, Ne.byteOffset + Ze, We, Ne.buffer, ye))), Pe.type = 0;
                else {
                  const ee = Te.textureFloat && (ue && Te.textureFloatLinearFiltering || !ue),
                    qe = Te.textureHalfFloat && (ue && Te.textureHalfFloatLinearFiltering || !ue),
                    Ye = (128 === Je || 64 === Je && !qe) && ee ? 1 : (64 === Je || 128 === Je && !ee) && qe ? 2 : 0;
                  let te, le = null;
                  if (128 === Je) switch (Ye) {
                    case 1:
                      te = me._GetFloatRGBAArrayBuffer, le = null;
                      break;
                    case 2:
                      te = me._GetFloatAsHalfFloatRGBAArrayBuffer, le = me._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      te = me._GetFloatAsUIntRGBAArrayBuffer, le = me._GetFloatRGBAArrayBuffer
                  } else switch (Ye) {
                    case 1:
                      te = me._GetHalfFloatAsFloatRGBAArrayBuffer, le = null;
                      break;
                    case 2:
                      te = me._GetHalfFloatRGBAArrayBuffer, le = me._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      te = me._GetHalfFloatAsUIntRGBAArrayBuffer, le = me._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  Pe.type = Ye, Me = te(Fe, Se, Ne.byteOffset + Ze, We, Ne.buffer, ye), He && 0 == ye && He.push(le ? le(Fe, Se, Ne.byteOffset + Ze, We, Ne.buffer, ye) : Me)
                }
                Me && ee._uploadDataToTextureDirectly(Pe, Me, qe, ye)
              } else if (Me.isRGB) Pe.type = 0, 24 === Je ? (Pe.format = 4, We = Fe * Se * 3, je = me._GetRGBArrayBuffer(Fe, Se, Ne.byteOffset + Ze, We, Ne.buffer, Ae, ne, Ue), ee._uploadDataToTextureDirectly(Pe, je, qe, ye)) : (Pe.format = 5, We = Fe * Se * 4, je = me._GetRGBAArrayBuffer(Fe, Se, Ne.byteOffset + Ze, We, Ne.buffer, Ae, ne, Ue, we), ee._uploadDataToTextureDirectly(Pe, je, qe, ye));
              else if (Me.isLuminance) {
                const Me = ee._getUnpackAlignement(),
                  Ye = Fe;
                We = Math.floor((Fe + Me - 1) / Me) * Me * (Se - 1) + Ye, je = me._GetLuminanceArrayBuffer(Fe, Se, Ne.byteOffset + Ze, We, Ne.buffer), Pe.format = 1, Pe.type = 0, ee._uploadDataToTextureDirectly(Pe, je, qe, ye)
              } else We = Math.max(4, Fe) / 4 * Math.max(4, Se) / 4 * De, je = new Uint8Array(Ne.buffer, Ne.byteOffset + Ze, We), Pe.type = 0, ee._uploadCompressedDataToTextureDirectly(Pe, ke, Fe, Se, je, qe, ye)
            }
            Ze += Je ? Fe * Se * (Je / 8) : We, Fe *= .5, Se *= .5, Fe = Math.max(1, Fe), Se = Math.max(1, Se)
          }
          if (void 0 !== he) break
        }
        He && He.length > 0 ? Me.sphericalPolynomial = ye.b.ConvertCubeMapToSphericalPolynomial({
          size: de[4],
          right: He[0],
          left: He[1],
          up: He[2],
          down: He[3],
          front: He[4],
          back: He[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : Me.sphericalPolynomial = void 0
      }
    }
    me.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);