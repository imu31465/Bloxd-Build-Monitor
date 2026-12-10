export const id = 680;
export const ids = [680];
export const modules = {
  58082: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      _TGATextureLoader: () => KN
    });
    var tN = eN(42991);

    function ON(NN) {
      let nN = 0;
      return {
        id_length: NN[nN++],
        colormap_type: NN[nN++],
        image_type: NN[nN++],
        colormap_index: NN[nN++] | NN[nN++] << 8,
        colormap_length: NN[nN++] | NN[nN++] << 8,
        colormap_size: NN[nN++],
        origin: [NN[nN++] | NN[nN++] << 8, NN[nN++] | NN[nN++] << 8],
        width: NN[nN++] | NN[nN++] << 8,
        height: NN[nN++] | NN[nN++] << 8,
        pixel_size: NN[nN++],
        flags: NN[17]
      }
    }

    function VN(NN, nN) {
      if (nN.length < 19) return void tN.c.Error("Unable to load TGA file - Not enough data to contain header");
      let eN = 18;
      const VN = ON(nN);
      if (VN.id_length + eN > nN.length) return void tN.c.Error("Unable to load TGA file - Not enough data");
      eN += VN.id_length;
      let KN, HN = !1,
        FN = !1,
        fN = !1;
      switch (VN.image_type) {
        case 9:
          HN = !0;
        case 1:
          FN = !0;
          break;
        case 10:
          HN = !0;
        case 2:
          break;
        case 11:
          HN = !0;
        case 3:
          fN = !0
      }
      const rN = VN.pixel_size >> 3,
        dN = VN.width * VN.height * rN;
      let LN, BN, jN, TN, hN, RN, XN;
      if (FN && (LN = nN.subarray(eN, eN += VN.colormap_length * (VN.colormap_size >> 3))), HN) {
        let NN, tN, ON;
        KN = new Uint8Array(dN);
        let VN = 0;
        const uN = new Uint8Array(rN);
        for (; eN < dN && VN < dN;)
          if (NN = nN[eN++], tN = 1 + (127 & NN), 128 & NN) {
            for (ON = 0; ON < rN; ++ON) uN[ON] = nN[eN++];
            for (ON = 0; ON < tN; ++ON) KN.set(uN, VN + ON * rN);
            VN += rN * tN
          } else {
            for (tN *= rN, ON = 0; ON < tN; ++ON) KN[VN + ON] = nN[eN++];
            VN += tN
          }
      } else KN = nN.subarray(eN, eN + (FN ? VN.width * VN.height : dN));
      switch ((48 & VN.flags) >> 4) {
        default:
        case 2:
          BN = 0, TN = 1, XN = VN.width, jN = 0, hN = 1, RN = VN.height;
          break;
        case 0:
          BN = 0, TN = 1, XN = VN.width, jN = VN.height - 1, hN = -1, RN = -1;
          break;
        case 3:
          BN = VN.width - 1, TN = -1, XN = -1, jN = 0, hN = 1, RN = VN.height;
          break;
        case 1:
          BN = VN.width - 1, TN = -1, XN = -1, jN = VN.height - 1, hN = -1, RN = -1
      }
      const YN = "_getImageData" + (fN ? "Grey" : "") + VN.pixel_size + "bits",
        gN = uN[YN](VN, LN, KN, jN, hN, RN, BN, TN, XN);
      NN.zB()._uploadDataToTextureDirectly(NN, gN)
    }
    const uN = {
      GetTGAHeader: ON,
      UploadContent: VN,
      _getImageData8bits: function(NN, nN, eN, tN, ON, VN, uN, KN, HN) {
        const FN = eN,
          fN = nN,
          rN = NN.width,
          dN = NN.height;
        let LN, BN, jN, TN = 0;
        const hN = new Uint8Array(rN * dN * 4);
        for (jN = tN; jN !== VN; jN += ON)
          for (BN = uN; BN !== HN; BN += KN, TN++) LN = FN[TN], hN[4 * (BN + rN * jN) + 3] = 255, hN[4 * (BN + rN * jN) + 2] = fN[3 * LN + 0], hN[4 * (BN + rN * jN) + 1] = fN[3 * LN + 1], hN[4 * (BN + rN * jN) + 0] = fN[3 * LN + 2];
        return hN
      },
      _getImageData16bits: function(NN, nN, eN, tN, ON, VN, uN, KN, HN) {
        const FN = eN,
          fN = NN.width,
          rN = NN.height;
        let dN, LN, BN, jN = 0;
        const TN = new Uint8Array(fN * rN * 4);
        for (BN = tN; BN !== VN; BN += ON)
          for (LN = uN; LN !== HN; LN += KN, jN += 2) {
            dN = FN[jN + 0] + (FN[jN + 1] << 8);
            const NN = 255 * ((31744 & dN) >> 10) / 31 | 0,
              nN = 255 * ((992 & dN) >> 5) / 31 | 0,
              eN = 255 * (31 & dN) / 31 | 0;
            TN[4 * (LN + fN * BN) + 0] = NN, TN[4 * (LN + fN * BN) + 1] = nN, TN[4 * (LN + fN * BN) + 2] = eN, TN[4 * (LN + fN * BN) + 3] = 32768 & dN ? 0 : 255
          }
        return TN
      },
      _getImageData24bits: function(NN, nN, eN, tN, ON, VN, uN, KN, HN) {
        const FN = eN,
          fN = NN.width,
          rN = NN.height;
        let dN, LN, BN = 0;
        const jN = new Uint8Array(fN * rN * 4);
        for (LN = tN; LN !== VN; LN += ON)
          for (dN = uN; dN !== HN; dN += KN, BN += 3) jN[4 * (dN + fN * LN) + 3] = 255, jN[4 * (dN + fN * LN) + 2] = FN[BN + 0], jN[4 * (dN + fN * LN) + 1] = FN[BN + 1], jN[4 * (dN + fN * LN) + 0] = FN[BN + 2];
        return jN
      },
      _getImageData32bits: function(NN, nN, eN, tN, ON, VN, uN, KN, HN) {
        const FN = eN,
          fN = NN.width,
          rN = NN.height;
        let dN, LN, BN = 0;
        const jN = new Uint8Array(fN * rN * 4);
        for (LN = tN; LN !== VN; LN += ON)
          for (dN = uN; dN !== HN; dN += KN, BN += 4) jN[4 * (dN + fN * LN) + 2] = FN[BN + 0], jN[4 * (dN + fN * LN) + 1] = FN[BN + 1], jN[4 * (dN + fN * LN) + 0] = FN[BN + 2], jN[4 * (dN + fN * LN) + 3] = FN[BN + 3];
        return jN
      },
      _getImageDataGrey8bits: function(NN, nN, eN, tN, ON, VN, uN, KN, HN) {
        const FN = eN,
          fN = NN.width,
          rN = NN.height;
        let dN, LN, BN, jN = 0;
        const TN = new Uint8Array(fN * rN * 4);
        for (BN = tN; BN !== VN; BN += ON)
          for (LN = uN; LN !== HN; LN += KN, jN++) dN = FN[jN], TN[4 * (LN + fN * BN) + 0] = dN, TN[4 * (LN + fN * BN) + 1] = dN, TN[4 * (LN + fN * BN) + 2] = dN, TN[4 * (LN + fN * BN) + 3] = 255;
        return TN
      },
      _getImageDataGrey16bits: function(NN, nN, eN, tN, ON, VN, uN, KN, HN) {
        const FN = eN,
          fN = NN.width,
          rN = NN.height;
        let dN, LN, BN = 0;
        const jN = new Uint8Array(fN * rN * 4);
        for (LN = tN; LN !== VN; LN += ON)
          for (dN = uN; dN !== HN; dN += KN, BN += 2) jN[4 * (dN + fN * LN) + 0] = FN[BN + 0], jN[4 * (dN + fN * LN) + 1] = FN[BN + 0], jN[4 * (dN + fN * LN) + 2] = FN[BN + 0], jN[4 * (dN + fN * LN) + 3] = FN[BN + 1];
        return jN
      }
    };
    class KN {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(NN, nN, eN) {
        const tN = new Uint8Array(NN.buffer, NN.byteOffset, NN.byteLength),
          uN = ON(tN);
        eN(uN.width, uN.height, nN.generateMipMaps, !1, (() => {
          VN(nN, tN)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);