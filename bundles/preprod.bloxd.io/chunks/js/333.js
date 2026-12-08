export const id = 333;
export const ids = [333];
export const modules = {
  57651: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => AP
    });
    class AP {}
    AP.AUTOSAMPLERSUFFIX = "Sampler", AP.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", AP.ALPHA_DISABLE = 0, AP.ALPHA_ADD = 1, AP.ALPHA_COMBINE = 2, AP.ALPHA_SUBTRACT = 3, AP.ALPHA_MULTIPLY = 4, AP.ALPHA_MAXIMIZED = 5, AP.ALPHA_ONEONE = 6, AP.ALPHA_PREMULTIPLIED = 7, AP.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, AP.ALPHA_INTERPOLATE = 9, AP.ALPHA_SCREENMODE = 10, AP.ALPHA_ONEONE_ONEONE = 11, AP.ALPHA_ALPHATOCOLOR = 12, AP.ALPHA_REVERSEONEMINUS = 13, AP.ALPHA_SRC_DSTONEMINUSSRCALPHA = 14, AP.ALPHA_ONEONE_ONEZERO = 15, AP.ALPHA_EXCLUSION = 16, AP.ALPHA_LAYER_ACCUMULATE = 17, AP.ALPHA_MIN = 18, AP.ALPHA_MAX = 19, AP.ALPHA_DUAL_SRC0_ADD_SRC1xDST = 20, AP.ALPHA_REPLACE_COLOR = 21, AP.ALPHA_EQUATION_ADD = 0, AP.ALPHA_EQUATION_SUBSTRACT = 1, AP.ALPHA_EQUATION_REVERSE_SUBTRACT = 2, AP.ALPHA_EQUATION_MAX = 3, AP.ALPHA_EQUATION_MIN = 4, AP.ALPHA_EQUATION_DARKEN = 5, AP.DELAYLOADSTATE_NONE = 0, AP.DELAYLOADSTATE_LOADED = 1, AP.DELAYLOADSTATE_LOADING = 2, AP.DELAYLOADSTATE_NOTLOADED = 4, AP.NEVER = 512, AP.ALWAYS = 519, AP.LESS = 513, AP.EQUAL = 514, AP.LEQUAL = 515, AP.GREATER = 516, AP.GEQUAL = 518, AP.NOTEQUAL = 517, AP.KEEP = 7680, AP.ZERO = 0, AP.REPLACE = 7681, AP.INCR = 7682, AP.DECR = 7683, AP.INVERT = 5386, AP.INCR_WRAP = 34055, AP.DECR_WRAP = 34056, AP.TEXTURE_CLAMP_ADDRESSMODE = 0, AP.TEXTURE_WRAP_ADDRESSMODE = 1, AP.TEXTURE_MIRROR_ADDRESSMODE = 2, AP.TEXTURE_REPETITION_NONE = 0, AP.TEXTURE_REPETITION_NOISE_BLEND = 1, AP.TEXTURE_REPETITION_HEX_TILING = 2, AP.TEXTURE_REPETITION_TILE_RANDOMIZATION = 3, AP.TEXTURE_REPETITION_VORONOI_BOMBING = 4, AP.TEXTURE_CREATIONFLAG_STORAGE = 1, AP.TEXTUREFORMAT_ALPHA = 0, AP.TEXTUREFORMAT_LUMINANCE = 1, AP.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, AP.TEXTUREFORMAT_RGB = 4, AP.TEXTUREFORMAT_RGBA = 5, AP.TEXTUREFORMAT_RED = 6, AP.TEXTUREFORMAT_R = 6, AP.TEXTUREFORMAT_R16_UNORM = 33322, AP.TEXTUREFORMAT_RG16_UNORM = 33324, AP.TEXTUREFORMAT_RGB16_UNORM = 32852, AP.TEXTUREFORMAT_RGBA16_UNORM = 32859, AP.TEXTUREFORMAT_R16_SNORM = 36760, AP.TEXTUREFORMAT_RG16_SNORM = 36761, AP.TEXTUREFORMAT_RGB16_SNORM = 36762, AP.TEXTUREFORMAT_RGBA16_SNORM = 36763, AP.TEXTUREFORMAT_RG = 7, AP.TEXTUREFORMAT_RED_INTEGER = 8, AP.TEXTUREFORMAT_R_INTEGER = 8, AP.TEXTUREFORMAT_RG_INTEGER = 9, AP.TEXTUREFORMAT_RGB_INTEGER = 10, AP.TEXTUREFORMAT_RGBA_INTEGER = 11, AP.TEXTUREFORMAT_BGRA = 12, AP.TEXTUREFORMAT_DEPTH24_STENCIL8 = 13, AP.TEXTUREFORMAT_DEPTH32_FLOAT = 14, AP.TEXTUREFORMAT_DEPTH16 = 15, AP.TEXTUREFORMAT_DEPTH24 = 16, AP.TEXTUREFORMAT_DEPTH24UNORM_STENCIL8 = 17, AP.TEXTUREFORMAT_DEPTH32FLOAT_STENCIL8 = 18, AP.TEXTUREFORMAT_STENCIL8 = 19, AP.TEXTUREFORMAT_UNDEFINED = 4294967295, AP.TEXTUREFORMAT_COMPRESSED_RGBA_BPTC_UNORM = 36492, AP.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_BPTC_UNORM = 36493, AP.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT = 36495, AP.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_SIGNED_FLOAT = 36494, AP.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT5 = 33779, AP.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = 35919, AP.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT3 = 33778, AP.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT = 35918, AP.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT1 = 33777, AP.TEXTUREFORMAT_COMPRESSED_RGB_S3TC_DXT1 = 33776, AP.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = 35917, AP.TEXTUREFORMAT_COMPRESSED_SRGB_S3TC_DXT1_EXT = 35916, AP.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_4x4 = 37808, AP.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x4 = 37809, AP.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x5 = 37810, AP.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x5 = 37811, AP.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x6 = 37812, AP.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x5 = 37813, AP.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x6 = 37814, AP.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x8 = 37815, AP.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x5 = 37816, AP.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x6 = 37817, AP.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x8 = 37818, AP.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x10 = 37819, AP.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x10 = 37820, AP.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x12 = 37821, AP.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = 37840, AP.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = 37841, AP.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = 37842, AP.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = 37843, AP.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = 37844, AP.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = 37845, AP.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = 37846, AP.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = 37847, AP.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = 37848, AP.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = 37849, AP.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = 37850, AP.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = 37851, AP.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = 37852, AP.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = 37853, AP.TEXTUREFORMAT_COMPRESSED_RGB_ETC1_WEBGL = 36196, AP.TEXTUREFORMAT_COMPRESSED_RGB8_ETC2 = 37492, AP.TEXTUREFORMAT_COMPRESSED_SRGB8_ETC2 = 37493, AP.TEXTUREFORMAT_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37494, AP.TEXTUREFORMAT_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37495, AP.TEXTUREFORMAT_COMPRESSED_RGBA8_ETC2_EAC = 37496, AP.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = 37497, AP.TEXTURETYPE_UNSIGNED_BYTE = 0, AP.TEXTURETYPE_UNSIGNED_INT = 0, AP.TEXTURETYPE_FLOAT = 1, AP.TEXTURETYPE_HALF_FLOAT = 2, AP.TEXTURETYPE_BYTE = 3, AP.TEXTURETYPE_SHORT = 4, AP.TEXTURETYPE_UNSIGNED_SHORT = 5, AP.TEXTURETYPE_INT = 6, AP.TEXTURETYPE_UNSIGNED_INTEGER = 7, AP.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, AP.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, AP.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, AP.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, AP.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, AP.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, AP.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, AP.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, AP.TEXTURETYPE_UNDEFINED = 16, AP.TEXTURE_2D = 3553, AP.TEXTURE_2D_ARRAY = 35866, AP.TEXTURE_CUBE_MAP = 34067, AP.TEXTURE_CUBE_MAP_ARRAY = 3735928559, AP.TEXTURE_3D = 32879, AP.TEXTURE_NEAREST_SAMPLINGMODE = 1, AP.TEXTURE_NEAREST_NEAREST = 1, AP.TEXTURE_BILINEAR_SAMPLINGMODE = 2, AP.TEXTURE_LINEAR_LINEAR = 2, AP.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, AP.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, AP.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, AP.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, AP.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, AP.TEXTURE_NEAREST_LINEAR = 7, AP.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, AP.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, AP.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, AP.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, AP.TEXTURE_LINEAR_NEAREST = 12, AP.TEXTURE_EXPLICIT_MODE = 0, AP.TEXTURE_SPHERICAL_MODE = 1, AP.TEXTURE_PLANAR_MODE = 2, AP.TEXTURE_CUBIC_MODE = 3, AP.TEXTURE_PROJECTION_MODE = 4, AP.TEXTURE_SKYBOX_MODE = 5, AP.TEXTURE_INVCUBIC_MODE = 6, AP.TEXTURE_EQUIRECTANGULAR_MODE = 7, AP.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, AP.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, AP.TEXTURE_FILTERING_QUALITY_OFFLINE = 4096, AP.TEXTURE_FILTERING_QUALITY_HIGH = 64, AP.TEXTURE_FILTERING_QUALITY_MEDIUM = 16, AP.TEXTURE_FILTERING_QUALITY_LOW = 8, AP.SCALEMODE_FLOOR = 1, AP.SCALEMODE_NEAREST = 2, AP.SCALEMODE_CEILING = 3, AP.MATERIAL_TextureDirtyFlag = 1, AP.MATERIAL_LightDirtyFlag = 2, AP.MATERIAL_FresnelDirtyFlag = 4, AP.MATERIAL_AttributesDirtyFlag = 8, AP.MATERIAL_MiscDirtyFlag = 16, AP.MATERIAL_PrePassDirtyFlag = 32, AP.MATERIAL_ImageProcessingDirtyFlag = 64, AP.MATERIAL_AllDirtyFlag = 127, AP.MATERIAL_TriangleFillMode = 0, AP.MATERIAL_WireFrameFillMode = 1, AP.MATERIAL_PointFillMode = 2, AP.MATERIAL_PointListDrawMode = 3, AP.MATERIAL_LineListDrawMode = 4, AP.MATERIAL_LineLoopDrawMode = 5, AP.MATERIAL_LineStripDrawMode = 6, AP.MATERIAL_TriangleStripDrawMode = 7, AP.MATERIAL_TriangleFanDrawMode = 8, AP.MATERIAL_ClockWiseSideOrientation = 0, AP.MATERIAL_CounterClockWiseSideOrientation = 1, AP.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR = 0, AP.MATERIAL_DIFFUSE_MODEL_BURLEY = 1, AP.MATERIAL_DIFFUSE_MODEL_LAMBERT = 2, AP.MATERIAL_DIFFUSE_MODEL_LEGACY = 3, AP.MATERIAL_DIELECTRIC_SPECULAR_MODEL_GLTF = 0, AP.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR = 1, AP.MATERIAL_CONDUCTOR_SPECULAR_MODEL_GLTF = 0, AP.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR = 1, AP.ACTION_NothingTrigger = 0, AP.ACTION_OnPickTrigger = 1, AP.ACTION_OnLeftPickTrigger = 2, AP.ACTION_OnRightPickTrigger = 3, AP.ACTION_OnCenterPickTrigger = 4, AP.ACTION_OnPickDownTrigger = 5, AP.ACTION_OnDoublePickTrigger = 6, AP.ACTION_OnPickUpTrigger = 7, AP.ACTION_OnPickOutTrigger = 16, AP.ACTION_OnLongPressTrigger = 8, AP.ACTION_OnPointerOverTrigger = 9, AP.ACTION_OnPointerOutTrigger = 10, AP.ACTION_OnEveryFrameTrigger = 11, AP.ACTION_OnIntersectionEnterTrigger = 12, AP.ACTION_OnIntersectionExitTrigger = 13, AP.ACTION_OnKeyDownTrigger = 14, AP.ACTION_OnKeyUpTrigger = 15, AP.PARTICLES_BILLBOARDMODE_Y = 2, AP.PARTICLES_BILLBOARDMODE_ALL = 7, AP.PARTICLES_BILLBOARDMODE_STRETCHED = 8, AP.PARTICLES_BILLBOARDMODE_STRETCHED_LOCAL = 9, AP.MESHES_CULLINGSTRATEGY_STANDARD = 0, AP.MESHES_CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, AP.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, AP.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, AP.SCENELOADER_NO_LOGGING = 0, AP.SCENELOADER_MINIMAL_LOGGING = 1, AP.SCENELOADER_SUMMARY_LOGGING = 2, AP.SCENELOADER_DETAILED_LOGGING = 3, AP.PREPASS_IRRADIANCE_LEGACY_TEXTURE_TYPE = 0, AP.PREPASS_POSITION_TEXTURE_TYPE = 1, AP.PREPASS_VELOCITY_TEXTURE_TYPE = 2, AP.PREPASS_REFLECTIVITY_TEXTURE_TYPE = 3, AP.PREPASS_COLOR_TEXTURE_TYPE = 4, AP.PREPASS_DEPTH_TEXTURE_TYPE = 5, AP.PREPASS_NORMAL_TEXTURE_TYPE = 6, AP.PREPASS_ALBEDO_SQRT_TEXTURE_TYPE = 7, AP.PREPASS_WORLD_NORMAL_TEXTURE_TYPE = 8, AP.PREPASS_LOCAL_POSITION_TEXTURE_TYPE = 9, AP.PREPASS_SCREENSPACE_DEPTH_TEXTURE_TYPE = 10, AP.PREPASS_VELOCITY_LINEAR_TEXTURE_TYPE = 11, AP.PREPASS_ALBEDO_TEXTURE_TYPE = 12, AP.PREPASS_NORMALIZED_VIEW_DEPTH_TEXTURE_TYPE = 13, AP.PREPASS_IRRADIANCE_TEXTURE_TYPE = 14, AP.PREPASS_OBJECT_ID_TEXTURE_TYPE = 15, AP.PREPASS_MESH_BLEND_TAG_TEXTURE_TYPE = 16, AP.BUFFER_CREATIONFLAG_READ = 1, AP.BUFFER_CREATIONFLAG_WRITE = 2, AP.BUFFER_CREATIONFLAG_READWRITE = 3, AP.BUFFER_CREATIONFLAG_UNIFORM = 4, AP.BUFFER_CREATIONFLAG_VERTEX = 8, AP.BUFFER_CREATIONFLAG_INDEX = 16, AP.BUFFER_CREATIONFLAG_STORAGE = 32, AP.BUFFER_CREATIONFLAG_INDIRECT = 64, AP.RENDERPASS_MAIN = 0, AP.INPUT_ALT_KEY = 18, AP.INPUT_CTRL_KEY = 17, AP.INPUT_META_KEY1 = 91, AP.INPUT_META_KEY2 = 92, AP.INPUT_META_KEY3 = 93, AP.INPUT_SHIFT_KEY = 16, AP.SNAPSHOTRENDERING_STANDARD = 0, AP.SNAPSHOTRENDERING_FAST = 1, AP.PERSPECTIVE_CAMERA = 0, AP.ORTHOGRAPHIC_CAMERA = 1, AP.FOVMODE_VERTICAL_FIXED = 0, AP.FOVMODE_HORIZONTAL_FIXED = 1, AP.RIG_MODE_NONE = 0, AP.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, AP.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, AP.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, AP.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, AP.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, AP.RIG_MODE_VR = 20, AP.RIG_MODE_CUSTOM = 22, AP.MAX_SUPPORTED_UV_SETS = 6, AP.GL_ALPHA_EQUATION_ADD = 32774, AP.GL_ALPHA_EQUATION_MIN = 32775, AP.GL_ALPHA_EQUATION_MAX = 32776, AP.GL_ALPHA_EQUATION_SUBTRACT = 32778, AP.GL_ALPHA_EQUATION_REVERSE_SUBTRACT = 32779, AP.GL_ALPHA_FUNCTION_SRC = 768, AP.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_COLOR = 769, AP.GL_ALPHA_FUNCTION_SRC_ALPHA = 770, AP.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_ALPHA = 771, AP.GL_ALPHA_FUNCTION_DST_ALPHA = 772, AP.GL_ALPHA_FUNCTION_ONE_MINUS_DST_ALPHA = 773, AP.GL_ALPHA_FUNCTION_DST_COLOR = 774, AP.GL_ALPHA_FUNCTION_ONE_MINUS_DST_COLOR = 775, AP.GL_ALPHA_FUNCTION_SRC_ALPHA_SATURATED = 776, AP.GL_ALPHA_FUNCTION_CONSTANT_COLOR = 32769, AP.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_COLOR = 32770, AP.GL_ALPHA_FUNCTION_CONSTANT_ALPHA = 32771, AP.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_ALPHA = 32772, AP.GL_ALPHA_FUNCTION_SRC1_COLOR = 35065, AP.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_COLOR = 35066, AP.GL_ALPHA_FUNCTION_SRC1_ALPHA = 34185, AP.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_ALPHA = 35067, AP.SnippetUrl = "https://snippet.babylonjs.com", AP.FOGMODE_NONE = 0, AP.FOGMODE_EXP = 1, AP.FOGMODE_EXP2 = 2, AP.FOGMODE_LINEAR = 3, AP.BYTE = 5120, AP.UNSIGNED_BYTE = 5121, AP.SHORT = 5122, AP.UNSIGNED_SHORT = 5123, AP.INT = 5124, AP.UNSIGNED_INT = 5125, AP.FLOAT = 5126, AP.HALF_FLOAT = 5131, AP.PositionKind = "position", AP.NormalKind = "normal", AP.TangentKind = "tangent", AP.UVKind = "uv", AP.UV2Kind = "uv2", AP.UV3Kind = "uv3", AP.UV4Kind = "uv4", AP.UV5Kind = "uv5", AP.UV6Kind = "uv6", AP.ColorKind = "color", AP.ColorInstanceKind = "instanceColor", AP.MatricesIndicesKind = "matricesIndices", AP.MatricesWeightsKind = "matricesWeights", AP.MatricesIndicesExtraKind = "matricesIndicesExtra", AP.MatricesWeightsExtraKind = "matricesWeightsExtra", AP.ANIMATIONTYPE_FLOAT = 0, AP.ANIMATIONTYPE_VECTOR3 = 1, AP.ANIMATIONTYPE_QUATERNION = 2, AP.ANIMATIONTYPE_MATRIX = 3, AP.ANIMATIONTYPE_COLOR3 = 4, AP.ANIMATIONTYPE_COLOR4 = 7, AP.ANIMATIONTYPE_VECTOR2 = 5, AP.ANIMATIONTYPE_SIZE = 6, AP.ShadowMinZ = 0, AP.ShadowMaxZ = 1e4, AP.OUTLINELAYER_SAMPLING_TRIDIRECTIONAL = 0, AP.OUTLINELAYER_SAMPLING_OCTADIRECTIONAL = 1
  },
  57625: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => lP
    });
    var AP = RP(44547),
      fP = RP(44553),
      sP = RP(40968),
      SP = RP(44813),
      GP = RP(44771);
    let lP = (() => {
      var PP;
      let JP, RP, lP, wP, IP = SP.d,
        gP = [];
      return PP = class extends IP {
        constructor() {
          super(...arguments), this._position = (0, AP.l)(this, gP), this._needProjectionMatrixCompute = !0, this._viewMatrix = sP.d.Identity(), this._projectionMatrix = sP.d.Identity()
        }
        _setPosition(PP) {
          this._position = PP
        }
        get position() {
          return this._position
        }
        set position(PP) {
          this._setPosition(PP)
        }
        _setDirection(PP) {
          this._direction = PP
        }
        get direction() {
          return this._direction
        }
        set direction(PP) {
          this._setDirection(PP)
        }
        get shadowMinZ() {
          return this._shadowMinZ
        }
        set shadowMinZ(PP) {
          this._shadowMinZ = PP, this.forceProjectionMatrixCompute()
        }
        get shadowMaxZ() {
          return this._shadowMaxZ
        }
        set shadowMaxZ(PP) {
          this._shadowMaxZ = PP, this.forceProjectionMatrixCompute()
        }
        computeTransformedInformation() {
          return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = sP.s.Zero()), sP.s.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDirection || (this.transformedDirection = sP.s.Zero()), sP.s.TransformNormalToRef(this.direction, this.parent.getWorldMatrix(), this.transformedDirection)), !0)
        }
        getDepthScale() {
          return 50
        }
        getShadowDirection(PP) {
          return this.transformedDirection ? this.transformedDirection : this.direction
        }
        getAbsolutePosition() {
          return this.transformedPosition ? this.transformedPosition : this.position
        }
        setDirectionToTarget(PP) {
          return this.direction = sP.s.Normalize(PP.subtract(this.position)), this.direction
        }
        getRotation() {
          this.direction.normalize();
          const PP = sP.s.Cross(this.direction, GP.c.Y),
            JP = sP.s.Cross(PP, this.direction);
          return sP.s.RotationFromAxis(PP, JP, this.direction)
        }
        needCube() {
          return !1
        }
        needProjectionMatrixCompute() {
          return this._needProjectionMatrixCompute
        }
        forceProjectionMatrixCompute() {
          this._needProjectionMatrixCompute = !0
        }
        _initCache() {
          super._initCache(), this._cache.position = sP.s.Zero()
        }
        _isSynchronized() {
          return !!this._cache.position.equals(this.position)
        }
        computeWorldMatrix(PP) {
          return !PP && this.isSynchronized() ? (this._currentRenderId = this.YM().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.Wk(this.position), this._worldMatrix || (this._worldMatrix = sP.d.Identity()), sP.d.TranslationToRef(this.position.x, this.position.y, this.position.z, this._worldMatrix), this.parent && this.parent.getWorldMatrix && (this._worldMatrix.multiplyToRef(this.parent.getWorldMatrix(), this._worldMatrix), this._markSyncedWithParent()), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix)
        }
        getDepthMinZ(PP) {
          return void 0 !== this.shadowMinZ ? this.shadowMinZ : PP?.minZ || 0
        }
        getDepthMaxZ(PP) {
          return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : PP?.maxZ || 1e4
        }
        setShadowProjectionMatrix(PP, JP, RP) {
          return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(JP, RP, PP) : this._setDefaultShadowProjectionMatrix(PP, JP, RP), this
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
        }
        getViewMatrix(PP) {
          const JP = sP.m.Cy[0];
          let RP = this.position;
          this.computeTransformedInformation() && (RP = this.transformedPosition), sP.s.NormalizeToRef(this.getShadowDirection(PP), JP), 1 === Math.abs(sP.s.Dot(JP, sP.s.Up())) && (JP.z = 1e-13);
          const AP = sP.m.Cy[1];
          return RP.addToRef(JP, AP), sP.d.LookAtLHToRef(RP, AP, sP.s.Up(), this._viewMatrix), this._viewMatrix
        }
        getProjectionMatrix(PP, JP) {
          return this.setShadowProjectionMatrix(this._projectionMatrix, PP ?? this._viewMatrix, JP ?? []), this._projectionMatrix
        }
      }, (() => {
        const sP = "function" === typeof Symbol && Symbol.metadata ? Object.create(IP[Symbol.metadata] ?? null) : void 0;
        JP = [(0, fP.D)()], RP = [(0, fP.D)()], lP = [(0, fP.F)()], wP = [(0, fP.F)()], (0, AP.j)(PP, null, JP, {
          kind: "getter",
          name: "position",
          static: !1,
          private: !1,
          access: {
            has: PP => "position" in PP,
            get: PP => PP.position
          },
          metadata: sP
        }, null, gP), (0, AP.j)(PP, null, RP, {
          kind: "getter",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: PP => "direction" in PP,
            get: PP => PP.direction
          },
          metadata: sP
        }, null, gP), (0, AP.j)(PP, null, lP, {
          kind: "getter",
          name: "shadowMinZ",
          static: !1,
          private: !1,
          access: {
            has: PP => "shadowMinZ" in PP,
            get: PP => PP.shadowMinZ
          },
          metadata: sP
        }, null, gP), (0, AP.j)(PP, null, wP, {
          kind: "getter",
          name: "shadowMaxZ",
          static: !1,
          private: !1,
          access: {
            has: PP => "shadowMaxZ" in PP,
            get: PP => PP.shadowMaxZ
          },
          metadata: sP
        }, null, gP), sP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: sP
        })
      })(), PP
    })()
  },
  57642: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP
    });
    var AP = RP(45023);
    class fP extends AP.h {
      constructor(PP, JP, RP, fP, sP) {
        let SP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          GP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          lP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
          wP = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          IP = arguments.length > 9 ? arguments[9] : void 0,
          gP = arguments.length > 10 ? arguments[10] : void 0,
          jP = arguments.length > 11 ? arguments[11] : void 0,
          vP = arguments.length > 12 ? arguments[12] : void 0;
        super(null, sP, !SP, GP, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, IP), this.format = fP, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== wP || (lP = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== wP || (lP = 1), this._texture = this._engine.createRawTexture(PP, JP, RP, fP, SP, GP, lP, null, wP, IP ?? 0, gP ?? !1, vP), this.wrapU = AP.h.CLAMP_ADDRESSMODE, this.wrapV = AP.h.CLAMP_ADDRESSMODE, this._waitingForData = !!jP && !PP)
      }
      update(PP) {
        this.updateMipLevel(PP, 0)
      }
      updateMipLevel(PP, JP) {
        this._getEngine().updateRawTexture(this._texture, PP, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, JP), this._waitingForData = !1
      }
      clone() {
        if (!this._texture) return super.clone();
        const PP = new fP(null, this.getSize().width, this.getSize().height, this.format, this.YM(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
        return PP._texture = this._texture, this._texture.incrementReferences(), PP
      }
      isReady() {
        return super.isReady() && !this._waitingForData
      }
      static CreateLuminanceTexture(PP, JP, RP, AP) {
        return new fP(PP, JP, RP, 1, AP, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateLuminanceAlphaTexture(PP, JP, RP, AP) {
        return new fP(PP, JP, RP, 2, AP, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateAlphaTexture(PP, JP, RP, AP) {
        return new fP(PP, JP, RP, 0, AP, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateRGBTexture(PP, JP, RP, AP) {
        return new fP(PP, JP, RP, 4, AP, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9])
      }
      static CreateRGBATexture(PP, JP, RP, AP) {
        return new fP(PP, JP, RP, 5, AP, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9], arguments.length > 10 && void 0 !== arguments[10] && arguments[10])
      }
      static CreateRGBAStorageTexture(PP, JP, RP, AP) {
        return new fP(PP, JP, RP, 5, AP, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, 1, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }
      static CreateRTexture(PP, JP, RP, sP) {
        let SP = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          GP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          lP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : AP.h.TRILINEAR_SAMPLINGMODE;
        return new fP(PP, JP, RP, 6, sP, SP, GP, lP, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
      }
      static CreateRStorageTexture(PP, JP, RP, sP) {
        let SP = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          GP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          lP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : AP.h.TRILINEAR_SAMPLINGMODE;
        return new fP(PP, JP, RP, 6, sP, SP, GP, lP, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
      }
    }
  },
  57682: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP.d
    });
    var AP = RP(44991);
    (0, AP.f)()
  },
  57628: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => AP.b
    });
    var AP = RP(45010);
    (0, AP.c)()
  },
  45010: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => jP,
      c: () => zP
    });
    var AP, fP, sP = RP(41088),
      SP = RP(44680),
      GP = RP(44955),
      lP = RP(45013),
      wP = RP(44842),
      IP = RP(45017),
      gP = RP(44430);
    class jP extends GP.c {
      _isShaderMaterial(PP) {
        return !!PP && "ShaderMaterial" === PP.getClassName()
      }
      constructor(PP) {
        let JP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          AP = arguments.length > 5 ? arguments[5] : void 0,
          fP = arguments.length > 6 ? arguments[6] : void 0,
          GP = arguments.length > 7 ? arguments[7] : void 0;
        super(PP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, JP, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = AP, this.useVertexAlpha = fP, this.color = new sP.c(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, JP && (this.color = JP.color.clone(), this.alpha = JP.alpha, this.useVertexColor = JP.useVertexColor, this.useVertexAlpha = JP.useVertexAlpha), this.intersectionThreshold = .1;
        const lP = {
          attributes: [SP.k.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? lP.defines.push("#define VERTEXALPHA") : lP.needAlphaBlending = !1, this.useVertexColor ? (lP.defines.push("#define VERTEXCOLOR"), lP.attributes.push(SP.k.ColorKind)) : (lP.uniforms.push("color"), this._color4 = new sP.g), GP) this.material = GP;
        else {
          this.YM().Ky().isWebGPU && !jP.ForceGLSL && (this._shaderLanguage = 1), lP.shaderLanguage = this._shaderLanguage, lP.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([RP.e(706).then((() => RP(58584))), RP.e(712).then((() => RP(58589)))]) : await Promise.all([RP.e(688).then((() => RP(58594))), RP.e(694).then((() => RP(58601)))])
          };
          const PP = new IP.s("colorShader", this.YM(), "color", lP, !1);
          PP.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(PP)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(PP) {
        const JP = this.material;
        if (JP === PP) return;
        const RP = JP && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(PP), RP && JP?.dispose()
      }
      _setInternalMaterial(PP) {
        this._setMaterial(PP), this.material && (this.material.fillMode = wP.c.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(PP) {}
      _bind(PP, JP) {
        if (!this._geometry) return this;
        const RP = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(JP, RP) : this._geometry._bind(JP, RP, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: PP,
            g: JP,
            b: RP
          } = this.color;
          this._color4.set(PP, JP, RP, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(PP, JP, RP) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const AP = this.YM().Ky();
        return this._unIndexed ? AP.drawArraysType(wP.c.LineListDrawMode, PP.verticesStart, PP.verticesCount, RP) : AP.drawElementsType(wP.c.LineListDrawMode, PP.indexStart, PP.indexCount, RP), this
      }
      dispose(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || JP) && this.material?.dispose(!1, !1, !0), super.dispose(PP)
      }
      clone(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        if (JP && void 0 === JP._addToSceneRootNodes) {
          const RP = JP;
          return RP.source = this, new jP(PP, this.YM(), RP.parent, RP.source, RP.doNotCloneChildren)
        }
        return new jP(PP, this.YM(), JP, this, RP)
      }
      createInstance(PP) {
        const JP = new vP(PP, this);
        if (this.sE) {
          JP.sE = {};
          for (const PP in this.sE) JP.sE[PP] = this.sE[PP]
        }
        return JP
      }
      serialize(PP) {
        super.serialize(PP), PP.color = this.color.sGP(), PP.alpha = this.alpha
      }
      static Parse(PP, JP) {
        const RP = new jP(PP.name, JP);
        return RP.color = sP.c.FromArray(PP.color), RP.alpha = PP.alpha, RP
      }
    }
    jP.ForceGLSL = !1;
    class vP extends lP.e {
      constructor(PP, JP) {
        super(PP, JP), this.intersectionThreshold = JP.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let yP = !1;

    function zP() {
      yP || (yP = !0, GP.c._LinesMeshParser = (PP, JP) => jP.Parse(PP, JP))
    }(AP = jP.prototype).enableEdgesRendering ?? (AP.enableEdgesRendering = (0, gP.j)("LinesMesh", "enableEdgesRendering")), (fP = vP.prototype).enableEdgesRendering ?? (fP.enableEdgesRendering = (0, gP.j)("InstancedLinesMesh", "enableEdgesRendering"))
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);