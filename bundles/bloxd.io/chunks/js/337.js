export const id = 337;
export const ids = [337];
export const modules = {
  57827: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN
    });
    class tN {}
    tN.AUTOSAMPLERSUFFIX = "Sampler", tN.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", tN.ALPHA_DISABLE = 0, tN.ALPHA_ADD = 1, tN.ALPHA_COMBINE = 2, tN.ALPHA_SUBTRACT = 3, tN.ALPHA_MULTIPLY = 4, tN.ALPHA_MAXIMIZED = 5, tN.ALPHA_ONEONE = 6, tN.ALPHA_PREMULTIPLIED = 7, tN.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, tN.ALPHA_INTERPOLATE = 9, tN.ALPHA_SCREENMODE = 10, tN.ALPHA_ONEONE_ONEONE = 11, tN.ALPHA_ALPHATOCOLOR = 12, tN.ALPHA_REVERSEONEMINUS = 13, tN.ALPHA_SRC_DSTONEMINUSSRCALPHA = 14, tN.ALPHA_ONEONE_ONEZERO = 15, tN.ALPHA_EXCLUSION = 16, tN.ALPHA_LAYER_ACCUMULATE = 17, tN.ALPHA_MIN = 18, tN.ALPHA_MAX = 19, tN.ALPHA_DUAL_SRC0_ADD_SRC1xDST = 20, tN.ALPHA_REPLACE_COLOR = 21, tN.ALPHA_EQUATION_ADD = 0, tN.ALPHA_EQUATION_SUBSTRACT = 1, tN.ALPHA_EQUATION_REVERSE_SUBTRACT = 2, tN.ALPHA_EQUATION_MAX = 3, tN.ALPHA_EQUATION_MIN = 4, tN.ALPHA_EQUATION_DARKEN = 5, tN.DELAYLOADSTATE_NONE = 0, tN.DELAYLOADSTATE_LOADED = 1, tN.DELAYLOADSTATE_LOADING = 2, tN.DELAYLOADSTATE_NOTLOADED = 4, tN.NEVER = 512, tN.ALWAYS = 519, tN.LESS = 513, tN.EQUAL = 514, tN.LEQUAL = 515, tN.GREATER = 516, tN.GEQUAL = 518, tN.NOTEQUAL = 517, tN.KEEP = 7680, tN.ZERO = 0, tN.REPLACE = 7681, tN.INCR = 7682, tN.DECR = 7683, tN.INVERT = 5386, tN.INCR_WRAP = 34055, tN.DECR_WRAP = 34056, tN.TEXTURE_CLAMP_ADDRESSMODE = 0, tN.TEXTURE_WRAP_ADDRESSMODE = 1, tN.TEXTURE_MIRROR_ADDRESSMODE = 2, tN.TEXTURE_REPETITION_NONE = 0, tN.TEXTURE_REPETITION_NOISE_BLEND = 1, tN.TEXTURE_REPETITION_HEX_TILING = 2, tN.TEXTURE_REPETITION_TILE_RANDOMIZATION = 3, tN.TEXTURE_REPETITION_VORONOI_BOMBING = 4, tN.TEXTURE_CREATIONFLAG_STORAGE = 1, tN.TEXTUREFORMAT_ALPHA = 0, tN.TEXTUREFORMAT_LUMINANCE = 1, tN.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, tN.TEXTUREFORMAT_RGB = 4, tN.TEXTUREFORMAT_RGBA = 5, tN.TEXTUREFORMAT_RED = 6, tN.TEXTUREFORMAT_R = 6, tN.TEXTUREFORMAT_R16_UNORM = 33322, tN.TEXTUREFORMAT_RG16_UNORM = 33324, tN.TEXTUREFORMAT_RGB16_UNORM = 32852, tN.TEXTUREFORMAT_RGBA16_UNORM = 32859, tN.TEXTUREFORMAT_R16_SNORM = 36760, tN.TEXTUREFORMAT_RG16_SNORM = 36761, tN.TEXTUREFORMAT_RGB16_SNORM = 36762, tN.TEXTUREFORMAT_RGBA16_SNORM = 36763, tN.TEXTUREFORMAT_RG = 7, tN.TEXTUREFORMAT_RED_INTEGER = 8, tN.TEXTUREFORMAT_R_INTEGER = 8, tN.TEXTUREFORMAT_RG_INTEGER = 9, tN.TEXTUREFORMAT_RGB_INTEGER = 10, tN.TEXTUREFORMAT_RGBA_INTEGER = 11, tN.TEXTUREFORMAT_BGRA = 12, tN.TEXTUREFORMAT_DEPTH24_STENCIL8 = 13, tN.TEXTUREFORMAT_DEPTH32_FLOAT = 14, tN.TEXTUREFORMAT_DEPTH16 = 15, tN.TEXTUREFORMAT_DEPTH24 = 16, tN.TEXTUREFORMAT_DEPTH24UNORM_STENCIL8 = 17, tN.TEXTUREFORMAT_DEPTH32FLOAT_STENCIL8 = 18, tN.TEXTUREFORMAT_STENCIL8 = 19, tN.TEXTUREFORMAT_UNDEFINED = 4294967295, tN.TEXTUREFORMAT_COMPRESSED_RGBA_BPTC_UNORM = 36492, tN.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_BPTC_UNORM = 36493, tN.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT = 36495, tN.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_SIGNED_FLOAT = 36494, tN.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT5 = 33779, tN.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = 35919, tN.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT3 = 33778, tN.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT = 35918, tN.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT1 = 33777, tN.TEXTUREFORMAT_COMPRESSED_RGB_S3TC_DXT1 = 33776, tN.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = 35917, tN.TEXTUREFORMAT_COMPRESSED_SRGB_S3TC_DXT1_EXT = 35916, tN.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_4x4 = 37808, tN.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x4 = 37809, tN.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x5 = 37810, tN.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x5 = 37811, tN.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x6 = 37812, tN.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x5 = 37813, tN.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x6 = 37814, tN.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x8 = 37815, tN.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x5 = 37816, tN.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x6 = 37817, tN.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x8 = 37818, tN.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x10 = 37819, tN.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x10 = 37820, tN.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x12 = 37821, tN.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = 37840, tN.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = 37841, tN.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = 37842, tN.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = 37843, tN.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = 37844, tN.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = 37845, tN.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = 37846, tN.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = 37847, tN.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = 37848, tN.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = 37849, tN.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = 37850, tN.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = 37851, tN.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = 37852, tN.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = 37853, tN.TEXTUREFORMAT_COMPRESSED_RGB_ETC1_WEBGL = 36196, tN.TEXTUREFORMAT_COMPRESSED_RGB8_ETC2 = 37492, tN.TEXTUREFORMAT_COMPRESSED_SRGB8_ETC2 = 37493, tN.TEXTUREFORMAT_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37494, tN.TEXTUREFORMAT_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37495, tN.TEXTUREFORMAT_COMPRESSED_RGBA8_ETC2_EAC = 37496, tN.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = 37497, tN.TEXTURETYPE_UNSIGNED_BYTE = 0, tN.TEXTURETYPE_UNSIGNED_INT = 0, tN.TEXTURETYPE_FLOAT = 1, tN.TEXTURETYPE_HALF_FLOAT = 2, tN.TEXTURETYPE_BYTE = 3, tN.TEXTURETYPE_SHORT = 4, tN.TEXTURETYPE_UNSIGNED_SHORT = 5, tN.TEXTURETYPE_INT = 6, tN.TEXTURETYPE_UNSIGNED_INTEGER = 7, tN.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, tN.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, tN.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, tN.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, tN.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, tN.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, tN.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, tN.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, tN.TEXTURETYPE_UNDEFINED = 16, tN.TEXTURE_2D = 3553, tN.TEXTURE_2D_ARRAY = 35866, tN.TEXTURE_CUBE_MAP = 34067, tN.TEXTURE_CUBE_MAP_ARRAY = 3735928559, tN.TEXTURE_3D = 32879, tN.TEXTURE_NEAREST_SAMPLINGMODE = 1, tN.TEXTURE_NEAREST_NEAREST = 1, tN.TEXTURE_BILINEAR_SAMPLINGMODE = 2, tN.TEXTURE_LINEAR_LINEAR = 2, tN.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, tN.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, tN.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, tN.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, tN.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, tN.TEXTURE_NEAREST_LINEAR = 7, tN.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, tN.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, tN.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, tN.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, tN.TEXTURE_LINEAR_NEAREST = 12, tN.TEXTURE_EXPLICIT_MODE = 0, tN.TEXTURE_SPHERICAL_MODE = 1, tN.TEXTURE_PLANAR_MODE = 2, tN.TEXTURE_CUBIC_MODE = 3, tN.TEXTURE_PROJECTION_MODE = 4, tN.TEXTURE_SKYBOX_MODE = 5, tN.TEXTURE_INVCUBIC_MODE = 6, tN.TEXTURE_EQUIRECTANGULAR_MODE = 7, tN.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, tN.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, tN.TEXTURE_FILTERING_QUALITY_OFFLINE = 4096, tN.TEXTURE_FILTERING_QUALITY_HIGH = 64, tN.TEXTURE_FILTERING_QUALITY_MEDIUM = 16, tN.TEXTURE_FILTERING_QUALITY_LOW = 8, tN.SCALEMODE_FLOOR = 1, tN.SCALEMODE_NEAREST = 2, tN.SCALEMODE_CEILING = 3, tN.MATERIAL_TextureDirtyFlag = 1, tN.MATERIAL_LightDirtyFlag = 2, tN.MATERIAL_FresnelDirtyFlag = 4, tN.MATERIAL_AttributesDirtyFlag = 8, tN.MATERIAL_MiscDirtyFlag = 16, tN.MATERIAL_PrePassDirtyFlag = 32, tN.MATERIAL_ImageProcessingDirtyFlag = 64, tN.MATERIAL_AllDirtyFlag = 127, tN.MATERIAL_TriangleFillMode = 0, tN.MATERIAL_WireFrameFillMode = 1, tN.MATERIAL_PointFillMode = 2, tN.MATERIAL_PointListDrawMode = 3, tN.MATERIAL_LineListDrawMode = 4, tN.MATERIAL_LineLoopDrawMode = 5, tN.MATERIAL_LineStripDrawMode = 6, tN.MATERIAL_TriangleStripDrawMode = 7, tN.MATERIAL_TriangleFanDrawMode = 8, tN.MATERIAL_ClockWiseSideOrientation = 0, tN.MATERIAL_CounterClockWiseSideOrientation = 1, tN.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR = 0, tN.MATERIAL_DIFFUSE_MODEL_BURLEY = 1, tN.MATERIAL_DIFFUSE_MODEL_LAMBERT = 2, tN.MATERIAL_DIFFUSE_MODEL_LEGACY = 3, tN.MATERIAL_DIELECTRIC_SPECULAR_MODEL_GLTF = 0, tN.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR = 1, tN.MATERIAL_CONDUCTOR_SPECULAR_MODEL_GLTF = 0, tN.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR = 1, tN.ACTION_NothingTrigger = 0, tN.ACTION_OnPickTrigger = 1, tN.ACTION_OnLeftPickTrigger = 2, tN.ACTION_OnRightPickTrigger = 3, tN.ACTION_OnCenterPickTrigger = 4, tN.ACTION_OnPickDownTrigger = 5, tN.ACTION_OnDoublePickTrigger = 6, tN.ACTION_OnPickUpTrigger = 7, tN.ACTION_OnPickOutTrigger = 16, tN.ACTION_OnLongPressTrigger = 8, tN.ACTION_OnPointerOverTrigger = 9, tN.ACTION_OnPointerOutTrigger = 10, tN.ACTION_OnEveryFrameTrigger = 11, tN.ACTION_OnIntersectionEnterTrigger = 12, tN.ACTION_OnIntersectionExitTrigger = 13, tN.ACTION_OnKeyDownTrigger = 14, tN.ACTION_OnKeyUpTrigger = 15, tN.PARTICLES_BILLBOARDMODE_Y = 2, tN.PARTICLES_BILLBOARDMODE_ALL = 7, tN.PARTICLES_BILLBOARDMODE_STRETCHED = 8, tN.PARTICLES_BILLBOARDMODE_STRETCHED_LOCAL = 9, tN.MESHES_CULLINGSTRATEGY_STANDARD = 0, tN.MESHES_CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, tN.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, tN.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, tN.SCENELOADER_NO_LOGGING = 0, tN.SCENELOADER_MINIMAL_LOGGING = 1, tN.SCENELOADER_SUMMARY_LOGGING = 2, tN.SCENELOADER_DETAILED_LOGGING = 3, tN.PREPASS_IRRADIANCE_LEGACY_TEXTURE_TYPE = 0, tN.PREPASS_POSITION_TEXTURE_TYPE = 1, tN.PREPASS_VELOCITY_TEXTURE_TYPE = 2, tN.PREPASS_REFLECTIVITY_TEXTURE_TYPE = 3, tN.PREPASS_COLOR_TEXTURE_TYPE = 4, tN.PREPASS_DEPTH_TEXTURE_TYPE = 5, tN.PREPASS_NORMAL_TEXTURE_TYPE = 6, tN.PREPASS_ALBEDO_SQRT_TEXTURE_TYPE = 7, tN.PREPASS_WORLD_NORMAL_TEXTURE_TYPE = 8, tN.PREPASS_LOCAL_POSITION_TEXTURE_TYPE = 9, tN.PREPASS_SCREENSPACE_DEPTH_TEXTURE_TYPE = 10, tN.PREPASS_VELOCITY_LINEAR_TEXTURE_TYPE = 11, tN.PREPASS_ALBEDO_TEXTURE_TYPE = 12, tN.PREPASS_NORMALIZED_VIEW_DEPTH_TEXTURE_TYPE = 13, tN.PREPASS_IRRADIANCE_TEXTURE_TYPE = 14, tN.PREPASS_OBJECT_ID_TEXTURE_TYPE = 15, tN.PREPASS_MESH_BLEND_TAG_TEXTURE_TYPE = 16, tN.BUFFER_CREATIONFLAG_READ = 1, tN.BUFFER_CREATIONFLAG_WRITE = 2, tN.BUFFER_CREATIONFLAG_READWRITE = 3, tN.BUFFER_CREATIONFLAG_UNIFORM = 4, tN.BUFFER_CREATIONFLAG_VERTEX = 8, tN.BUFFER_CREATIONFLAG_INDEX = 16, tN.BUFFER_CREATIONFLAG_STORAGE = 32, tN.BUFFER_CREATIONFLAG_INDIRECT = 64, tN.RENDERPASS_MAIN = 0, tN.INPUT_ALT_KEY = 18, tN.INPUT_CTRL_KEY = 17, tN.INPUT_META_KEY1 = 91, tN.INPUT_META_KEY2 = 92, tN.INPUT_META_KEY3 = 93, tN.INPUT_SHIFT_KEY = 16, tN.SNAPSHOTRENDERING_STANDARD = 0, tN.SNAPSHOTRENDERING_FAST = 1, tN.PERSPECTIVE_CAMERA = 0, tN.ORTHOGRAPHIC_CAMERA = 1, tN.FOVMODE_VERTICAL_FIXED = 0, tN.FOVMODE_HORIZONTAL_FIXED = 1, tN.RIG_MODE_NONE = 0, tN.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, tN.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, tN.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, tN.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, tN.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, tN.RIG_MODE_VR = 20, tN.RIG_MODE_CUSTOM = 22, tN.MAX_SUPPORTED_UV_SETS = 6, tN.GL_ALPHA_EQUATION_ADD = 32774, tN.GL_ALPHA_EQUATION_MIN = 32775, tN.GL_ALPHA_EQUATION_MAX = 32776, tN.GL_ALPHA_EQUATION_SUBTRACT = 32778, tN.GL_ALPHA_EQUATION_REVERSE_SUBTRACT = 32779, tN.GL_ALPHA_FUNCTION_SRC = 768, tN.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_COLOR = 769, tN.GL_ALPHA_FUNCTION_SRC_ALPHA = 770, tN.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_ALPHA = 771, tN.GL_ALPHA_FUNCTION_DST_ALPHA = 772, tN.GL_ALPHA_FUNCTION_ONE_MINUS_DST_ALPHA = 773, tN.GL_ALPHA_FUNCTION_DST_COLOR = 774, tN.GL_ALPHA_FUNCTION_ONE_MINUS_DST_COLOR = 775, tN.GL_ALPHA_FUNCTION_SRC_ALPHA_SATURATED = 776, tN.GL_ALPHA_FUNCTION_CONSTANT_COLOR = 32769, tN.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_COLOR = 32770, tN.GL_ALPHA_FUNCTION_CONSTANT_ALPHA = 32771, tN.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_ALPHA = 32772, tN.GL_ALPHA_FUNCTION_SRC1_COLOR = 35065, tN.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_COLOR = 35066, tN.GL_ALPHA_FUNCTION_SRC1_ALPHA = 34185, tN.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_ALPHA = 35067, tN.SnippetUrl = "https://snippet.babylonjs.com", tN.FOGMODE_NONE = 0, tN.FOGMODE_EXP = 1, tN.FOGMODE_EXP2 = 2, tN.FOGMODE_LINEAR = 3, tN.BYTE = 5120, tN.UNSIGNED_BYTE = 5121, tN.SHORT = 5122, tN.UNSIGNED_SHORT = 5123, tN.INT = 5124, tN.UNSIGNED_INT = 5125, tN.FLOAT = 5126, tN.HALF_FLOAT = 5131, tN.PositionKind = "position", tN.NormalKind = "normal", tN.TangentKind = "tangent", tN.UVKind = "uv", tN.UV2Kind = "uv2", tN.UV3Kind = "uv3", tN.UV4Kind = "uv4", tN.UV5Kind = "uv5", tN.UV6Kind = "uv6", tN.ColorKind = "color", tN.ColorInstanceKind = "instanceColor", tN.MatricesIndicesKind = "matricesIndices", tN.MatricesWeightsKind = "matricesWeights", tN.MatricesIndicesExtraKind = "matricesIndicesExtra", tN.MatricesWeightsExtraKind = "matricesWeightsExtra", tN.ANIMATIONTYPE_FLOAT = 0, tN.ANIMATIONTYPE_VECTOR3 = 1, tN.ANIMATIONTYPE_QUATERNION = 2, tN.ANIMATIONTYPE_MATRIX = 3, tN.ANIMATIONTYPE_COLOR3 = 4, tN.ANIMATIONTYPE_COLOR4 = 7, tN.ANIMATIONTYPE_VECTOR2 = 5, tN.ANIMATIONTYPE_SIZE = 6, tN.ShadowMinZ = 0, tN.ShadowMaxZ = 1e4, tN.OUTLINELAYER_SAMPLING_TRIDIRECTIONAL = 0, tN.OUTLINELAYER_SAMPLING_OCTADIRECTIONAL = 1
  },
  57811: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => HN
    });
    var tN = eN(44781),
      ON = eN(44785),
      VN = eN(41256),
      uN = eN(45031),
      KN = eN(45e3);
    let HN = (() => {
      var NN;
      let nN, eN, HN, FN, fN = uN.e,
        rN = [];
      return NN = class extends fN {
        constructor() {
          super(...arguments), this._position = (0, tN.m)(this, rN), this._needProjectionMatrixCompute = !0, this._viewMatrix = VN.d.Identity(), this._projectionMatrix = VN.d.Identity()
        }
        _setPosition(NN) {
          this._position = NN
        }
        get position() {
          return this._position
        }
        set position(NN) {
          this._setPosition(NN)
        }
        _setDirection(NN) {
          this._direction = NN
        }
        get direction() {
          return this._direction
        }
        set direction(NN) {
          this._setDirection(NN)
        }
        get shadowMinZ() {
          return this._shadowMinZ
        }
        set shadowMinZ(NN) {
          this._shadowMinZ = NN, this.forceProjectionMatrixCompute()
        }
        get shadowMaxZ() {
          return this._shadowMaxZ
        }
        set shadowMaxZ(NN) {
          this._shadowMaxZ = NN, this.forceProjectionMatrixCompute()
        }
        computeTransformedInformation() {
          return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = VN.q.Zero()), VN.q.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDirection || (this.transformedDirection = VN.q.Zero()), VN.q.TransformNormalToRef(this.direction, this.parent.getWorldMatrix(), this.transformedDirection)), !0)
        }
        getDepthScale() {
          return 50
        }
        getShadowDirection(NN) {
          return this.transformedDirection ? this.transformedDirection : this.direction
        }
        getAbsolutePosition() {
          return this.transformedPosition ? this.transformedPosition : this.position
        }
        setDirectionToTarget(NN) {
          return this.direction = VN.q.Normalize(NN.subtract(this.position)), this.direction
        }
        getRotation() {
          this.direction.normalize();
          const NN = VN.q.Cross(this.direction, KN.e.Y),
            nN = VN.q.Cross(NN, this.direction);
          return VN.q.RotationFromAxis(NN, nN, this.direction)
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
          super._initCache(), this._cache.position = VN.q.Zero()
        }
        _isSynchronized() {
          return !!this._cache.position.equals(this.position)
        }
        computeWorldMatrix(NN) {
          return !NN && this.isSynchronized() ? (this._currentRenderId = this.UW().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.bS(this.position), this._worldMatrix || (this._worldMatrix = VN.d.Identity()), VN.d.TranslationToRef(this.position.x, this.position.y, this.position.z, this._worldMatrix), this.parent && this.parent.getWorldMatrix && (this._worldMatrix.multiplyToRef(this.parent.getWorldMatrix(), this._worldMatrix), this._markSyncedWithParent()), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix)
        }
        getDepthMinZ(NN) {
          return void 0 !== this.shadowMinZ ? this.shadowMinZ : NN?.minZ || 0
        }
        getDepthMaxZ(NN) {
          return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : NN?.maxZ || 1e4
        }
        setShadowProjectionMatrix(NN, nN, eN) {
          return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(nN, eN, NN) : this._setDefaultShadowProjectionMatrix(NN, nN, eN), this
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
        }
        getViewMatrix(NN) {
          const nN = VN.m.AB[0];
          let eN = this.position;
          this.computeTransformedInformation() && (eN = this.transformedPosition), VN.q.NormalizeToRef(this.getShadowDirection(NN), nN), 1 === Math.abs(VN.q.Dot(nN, VN.q.Up())) && (nN.z = 1e-13);
          const tN = VN.m.AB[1];
          return eN.addToRef(nN, tN), VN.d.LookAtLHToRef(eN, tN, VN.q.Up(), this._viewMatrix), this._viewMatrix
        }
        getProjectionMatrix(NN, nN) {
          return this.setShadowProjectionMatrix(this._projectionMatrix, NN ?? this._viewMatrix, nN ?? []), this._projectionMatrix
        }
      }, (() => {
        const VN = "function" === typeof Symbol && Symbol.metadata ? Object.create(fN[Symbol.metadata] ?? null) : void 0;
        nN = [(0, ON.w)()], eN = [(0, ON.w)()], HN = [(0, ON.A)()], FN = [(0, ON.A)()], (0, tN.i)(NN, null, nN, {
          kind: "getter",
          name: "position",
          static: !1,
          private: !1,
          access: {
            has: NN => "position" in NN,
            get: NN => NN.position
          },
          metadata: VN
        }, null, rN), (0, tN.i)(NN, null, eN, {
          kind: "getter",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: NN => "direction" in NN,
            get: NN => NN.direction
          },
          metadata: VN
        }, null, rN), (0, tN.i)(NN, null, HN, {
          kind: "getter",
          name: "shadowMinZ",
          static: !1,
          private: !1,
          access: {
            has: NN => "shadowMinZ" in NN,
            get: NN => NN.shadowMinZ
          },
          metadata: VN
        }, null, rN), (0, tN.i)(NN, null, FN, {
          kind: "getter",
          name: "shadowMaxZ",
          static: !1,
          private: !1,
          access: {
            has: NN => "shadowMaxZ" in NN,
            get: NN => NN.shadowMaxZ
          },
          metadata: VN
        }, null, rN), VN && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: VN
        })
      })(), NN
    })()
  },
  57819: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ON
    });
    var tN = eN(45237);
    class ON extends tN.d {
      constructor(NN, nN, eN, ON, VN) {
        let uN = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          KN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          HN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
          FN = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          fN = arguments.length > 9 ? arguments[9] : void 0,
          rN = arguments.length > 10 ? arguments[10] : void 0,
          dN = arguments.length > 11 ? arguments[11] : void 0,
          LN = arguments.length > 12 ? arguments[12] : void 0;
        super(null, VN, !uN, KN, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, fN), this.format = ON, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== FN || (HN = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== FN || (HN = 1), this._texture = this._engine.createRawTexture(NN, nN, eN, ON, uN, KN, HN, null, FN, fN ?? 0, rN ?? !1, LN), this.wrapU = tN.d.CLAMP_ADDRESSMODE, this.wrapV = tN.d.CLAMP_ADDRESSMODE, this._waitingForData = !!dN && !NN)
      }
      update(NN) {
        this.updateMipLevel(NN, 0)
      }
      updateMipLevel(NN, nN) {
        this._getEngine().updateRawTexture(this._texture, NN, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, nN), this._waitingForData = !1
      }
      clone() {
        if (!this._texture) return super.clone();
        const NN = new ON(null, this.getSize().width, this.getSize().height, this.format, this.UW(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
        return NN._texture = this._texture, this._texture.incrementReferences(), NN
      }
      isReady() {
        return super.isReady() && !this._waitingForData
      }
      static CreateLuminanceTexture(NN, nN, eN, tN) {
        return new ON(NN, nN, eN, 1, tN, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateLuminanceAlphaTexture(NN, nN, eN, tN) {
        return new ON(NN, nN, eN, 2, tN, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateAlphaTexture(NN, nN, eN, tN) {
        return new ON(NN, nN, eN, 0, tN, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateRGBTexture(NN, nN, eN, tN) {
        return new ON(NN, nN, eN, 4, tN, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9])
      }
      static CreateRGBATexture(NN, nN, eN, tN) {
        return new ON(NN, nN, eN, 5, tN, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9], arguments.length > 10 && void 0 !== arguments[10] && arguments[10])
      }
      static CreateRGBAStorageTexture(NN, nN, eN, tN) {
        return new ON(NN, nN, eN, 5, tN, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, 1, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }
      static CreateRTexture(NN, nN, eN, VN) {
        let uN = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          KN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          HN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : tN.d.TRILINEAR_SAMPLINGMODE;
        return new ON(NN, nN, eN, 6, VN, uN, KN, HN, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
      }
      static CreateRStorageTexture(NN, nN, eN, VN) {
        let uN = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          KN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          HN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : tN.d.TRILINEAR_SAMPLINGMODE;
        return new ON(NN, nN, eN, 6, VN, uN, KN, HN, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
      }
    }
  },
  57866: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN.d
    });
    var tN = eN(45202);
    (0, tN.h)()
  },
  57814: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => tN.c
    });
    var tN = eN(45214);
    (0, tN.e)()
  },
  45214: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => dN,
      e: () => jN
    });
    var tN, ON, VN = eN(41365),
      uN = eN(44917),
      KN = eN(45169),
      HN = eN(45220),
      FN = eN(45063),
      fN = eN(45228),
      rN = eN(44658);
    class dN extends KN.c {
      _isShaderMaterial(NN) {
        return !!NN && "ShaderMaterial" === NN.getClassName()
      }
      constructor(NN) {
        let nN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          tN = arguments.length > 5 ? arguments[5] : void 0,
          ON = arguments.length > 6 ? arguments[6] : void 0,
          KN = arguments.length > 7 ? arguments[7] : void 0;
        super(NN, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, nN, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = tN, this.useVertexAlpha = ON, this.color = new VN.d(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, nN && (this.color = nN.color.clone(), this.alpha = nN.alpha, this.useVertexColor = nN.useVertexColor, this.useVertexAlpha = nN.useVertexAlpha), this.intersectionThreshold = .1;
        const HN = {
          attributes: [uN.i.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? HN.defines.push("#define VERTEXALPHA") : HN.needAlphaBlending = !1, this.useVertexColor ? (HN.defines.push("#define VERTEXCOLOR"), HN.attributes.push(uN.i.ColorKind)) : (HN.uniforms.push("color"), this._color4 = new VN.f), KN) this.material = KN;
        else {
          this.UW().zB().isWebGPU && !dN.ForceGLSL && (this._shaderLanguage = 1), HN.shaderLanguage = this._shaderLanguage, HN.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([eN.e(710).then((() => eN(58777))), eN.e(716).then((() => eN(58786)))]) : await Promise.all([eN.e(692).then((() => eN(58795))), eN.e(698).then((() => eN(58800)))])
          };
          const NN = new fN.t("colorShader", this.UW(), "color", HN, !1);
          NN.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(NN)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(NN) {
        const nN = this.material;
        if (nN === NN) return;
        const eN = nN && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(NN), eN && nN?.dispose()
      }
      _setInternalMaterial(NN) {
        this._setMaterial(NN), this.material && (this.material.fillMode = FN.c.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(NN) {}
      _bind(NN, nN) {
        if (!this._geometry) return this;
        const eN = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(nN, eN) : this._geometry._bind(nN, eN, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: NN,
            g: nN,
            b: eN
          } = this.color;
          this._color4.set(NN, nN, eN, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(NN, nN, eN) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const tN = this.UW().zB();
        return this._unIndexed ? tN.drawArraysType(FN.c.LineListDrawMode, NN.verticesStart, NN.verticesCount, eN) : tN.drawElementsType(FN.c.LineListDrawMode, NN.indexStart, NN.indexCount, eN), this
      }
      dispose(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || nN) && this.material?.dispose(!1, !1, !0), super.dispose(NN)
      }
      clone(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        if (nN && void 0 === nN._addToSceneRootNodes) {
          const eN = nN;
          return eN.source = this, new dN(NN, this.UW(), eN.parent, eN.source, eN.doNotCloneChildren)
        }
        return new dN(NN, this.UW(), nN, this, eN)
      }
      createInstance(NN) {
        const nN = new LN(NN, this);
        if (this.r_) {
          nN.r_ = {};
          for (const NN in this.r_) nN.r_[NN] = this.r_[NN]
        }
        return nN
      }
      serialize(NN) {
        super.serialize(NN), NN.color = this.color.muN(), NN.alpha = this.alpha
      }
      static Parse(NN, nN) {
        const eN = new dN(NN.name, nN);
        return eN.color = VN.d.FromArray(NN.color), eN.alpha = NN.alpha, eN
      }
    }
    dN.ForceGLSL = !1;
    class LN extends HN.c {
      constructor(NN, nN) {
        super(NN, nN), this.intersectionThreshold = nN.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let BN = !1;

    function jN() {
      BN || (BN = !0, KN.c._LinesMeshParser = (NN, nN) => dN.Parse(NN, nN))
    }(tN = dN.prototype).enableEdgesRendering ?? (tN.enableEdgesRendering = (0, rN.i)("LinesMesh", "enableEdgesRendering")), (ON = LN.prototype).enableEdgesRendering ?? (ON.enableEdgesRendering = (0, rN.i)("InstancedLinesMesh", "enableEdgesRendering"))
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);