"use strict";
const NS = "http://www.w3.org/2000/svg",
  $ = (id) => document.getElementById(id);
const colors = {
  drums: "#f6cb45",
  melody: "#cc91ed",
  bass: "#83cb73",
  synth: "#f38ca5",
  effects: "#43b5e5",
};
const dark = { drums: "#5c4819", melody: "#8f36cf", bass: "#238e12" },
  pale = { melody: "#b98ae0", bass: "#74b967" };
const field = $("field"),
  groups = {
    drums: $("drums"),
    melody: $("melody"),
    bass: $("bass"),
    synth: $("synth"),
    effects: $("effects"),
  };
let state = {
  playing: false,
  bpm: 113,
  step: -1,
  loops: 0,
  volume: 1,
  delay: 0,
  chorus: 0,
  drive: 0,
  drumEnabled: [true, true, true, true, true],
  position: -1,
  drumHits: [false, false, false, false, false],
  noteHits: { melody: Array(6).fill(-100), bass: Array(6).fill(-100) },
  variants: { melody: 0, bass: 0 },
};

const names = ["Kick", "Snare / Clap", "Closed hat", "Open hat", "Tom"];
const layerCount = () => state.drumEnabled.filter(Boolean).length;

const tracks = [
  [
    [0, 76, 600, 110],
    [3, 72, 336, 95],
    [5, 71, 192, 78],
    [6, 72, 648, 107],
    [10, 69, 408, 99],
    [14, 76, 360, 86],
    [16, 77, 552, 110],
    [19, 72, 408, 95],
    [22, 69, 192, 78],
    [23, 72, 624, 107],
    [27, 76, 408, 99],
    [30, 77, 360, 86],
    [32, 76, 600, 110],
    [35, 79, 480, 95],
    [38, 76, 480, 78],
    [41, 74, 192, 107],
    [42, 72, 576, 99],
    [46, 67, 360, 86],
    [48, 71, 480, 110],
    [51, 74, 384, 95],
    [53, 69, 192, 78],
    [54, 71, 552, 107],
    [58, 67, 408, 99],
    [60, 74, 528, 86],
    [64, 77, 600, 110],
    [67, 74, 336, 95],
    [69, 72, 192, 78],
    [70, 74, 648, 107],
    [74, 69, 408, 99],
    [78, 77, 360, 86],
    [80, 76, 552, 110],
    [83, 72, 408, 95],
    [86, 71, 192, 78],
    [87, 72, 624, 107],
    [91, 76, 408, 99],
    [94, 81, 360, 86],
    [96, 79, 600, 110],
    [99, 76, 480, 95],
    [102, 71, 480, 78],
    [105, 74, 192, 107],
    [106, 76, 576, 99],
    [110, 79, 360, 86],
    [112, 74, 480, 110],
    [115, 71, 384, 95],
    [117, 69, 192, 78],
    [118, 71, 552, 107],
    [122, 67, 408, 99],
    [124, 71, 528, 86],
    [128, 79, 600, 110],
    [131, 75, 336, 95],
    [133, 74, 192, 78],
    [134, 75, 648, 107],
    [138, 72, 408, 99],
    [142, 79, 360, 86],
    [144, 80, 552, 110],
    [147, 75, 408, 95],
    [150, 72, 192, 78],
    [151, 75, 624, 107],
    [155, 79, 408, 99],
    [158, 80, 360, 86],
    [160, 79, 600, 110],
    [163, 82, 480, 95],
    [166, 79, 480, 78],
    [169, 77, 192, 107],
    [170, 75, 576, 99],
    [174, 70, 360, 86],
    [176, 74, 480, 110],
    [179, 77, 384, 95],
    [181, 72, 192, 78],
    [182, 74, 552, 107],
    [186, 70, 408, 99],
    [188, 77, 528, 86],
    [192, 80, 600, 110],
    [195, 77, 336, 95],
    [197, 75, 192, 78],
    [198, 77, 648, 107],
    [202, 72, 408, 99],
    [206, 80, 360, 86],
    [208, 79, 552, 110],
    [211, 75, 408, 95],
    [214, 74, 192, 78],
    [215, 75, 624, 107],
    [219, 79, 408, 99],
    [222, 84, 360, 86],
    [224, 82, 600, 110],
    [227, 79, 480, 95],
    [230, 74, 480, 78],
    [233, 77, 192, 107],
    [234, 79, 576, 99],
    [238, 82, 360, 86],
    [240, 77, 480, 110],
    [243, 74, 384, 95],
    [245, 72, 192, 78],
    [246, 74, 552, 107],
    [250, 70, 408, 99],
    [252, 74, 528, 86],
    [256, 82, 600, 110],
    [259, 78, 336, 95],
    [261, 77, 192, 78],
    [262, 78, 648, 107],
    [266, 75, 408, 99],
    [270, 82, 360, 86],
    [272, 83, 552, 110],
    [275, 78, 408, 95],
    [278, 75, 192, 78],
    [279, 78, 624, 107],
    [283, 82, 408, 99],
    [286, 83, 360, 86],
    [288, 82, 600, 110],
    [291, 85, 480, 95],
    [294, 82, 480, 78],
    [297, 80, 192, 107],
    [298, 78, 576, 99],
    [302, 73, 360, 86],
    [304, 77, 480, 110],
    [307, 80, 384, 95],
    [309, 75, 249, 78],
    [310, 78, 1520, 107],
    [314, 73, 408, 99],
    [316, 80, 528, 86],
    [320, 83, 600, 110],
    [323, 80, 336, 95],
    [325, 78, 192, 78],
    [326, 80, 648, 107],
    [330, 75, 408, 99],
    [334, 83, 360, 86],
    [336, 82, 552, 110],
    [339, 78, 408, 95],
    [342, 77, 192, 78],
    [343, 78, 624, 107],
    [347, 82, 408, 99],
    [350, 87, 360, 86],
    [352, 85, 600, 110],
    [355, 82, 480, 95],
    [358, 77, 480, 78],
    [361, 80, 192, 107],
    [362, 82, 576, 99],
    [366, 85, 360, 86],
    [368, 80, 480, 110],
    [371, 77, 384, 95],
    [373, 75, 192, 78],
    [374, 77, 552, 107],
    [378, 73, 408, 99],
    [380, 77, 528, 86],
    [384, 85, 600, 110],
    [387, 81, 336, 95],
    [389, 80, 192, 78],
    [390, 81, 648, 107],
    [394, 78, 408, 99],
    [398, 85, 360, 86],
    [400, 86, 552, 110],
    [403, 81, 408, 95],
    [406, 78, 192, 78],
    [407, 81, 624, 107],
    [411, 85, 408, 99],
    [414, 86, 360, 86],
    [416, 85, 600, 110],
    [419, 88, 480, 95],
    [422, 85, 480, 78],
    [425, 83, 192, 107],
    [426, 81, 576, 99],
    [430, 76, 360, 86],
    [432, 80, 480, 110],
    [435, 83, 384, 95],
    [437, 78, 192, 78],
    [438, 80, 552, 107],
    [442, 76, 408, 99],
    [444, 83, 528, 86],
    [448, 86, 600, 110],
    [451, 83, 336, 95],
    [453, 81, 192, 78],
    [454, 83, 648, 107],
    [458, 78, 408, 99],
    [462, 86, 360, 86],
    [464, 85, 552, 110],
    [467, 81, 408, 95],
    [470, 80, 192, 78],
    [471, 81, 624, 107],
    [475, 85, 408, 99],
    [478, 90, 360, 86],
    [480, 88, 600, 110],
    [483, 85, 480, 95],
    [486, 80, 480, 78],
    [489, 83, 192, 107],
    [490, 85, 576, 99],
    [494, 88, 360, 86],
    [496, 83, 480, 110],
    [499, 80, 384, 95],
    [501, 78, 192, 78],
    [502, 80, 552, 107],
    [506, 76, 408, 99],
    [508, 80, 528, 86],
    [512, 73, 600, 110],
    [515, 69, 336, 95],
    [517, 68, 192, 78],
    [518, 69, 648, 107],
    [522, 66, 408, 99],
    [526, 73, 360, 86],
    [528, 74, 552, 110],
    [531, 69, 408, 95],
    [534, 66, 192, 78],
    [535, 69, 624, 107],
    [539, 73, 408, 99],
    [542, 74, 360, 86],
    [544, 73, 600, 110],
    [547, 76, 480, 95],
    [550, 73, 480, 78],
    [553, 71, 192, 107],
    [554, 69, 576, 99],
    [558, 64, 360, 86],
    [560, 68, 480, 110],
    [563, 71, 384, 95],
    [565, 66, 192, 78],
    [566, 68, 552, 107],
    [570, 64, 408, 99],
    [572, 71, 528, 86],
    [576, 74, 600, 110],
    [579, 71, 336, 95],
    [581, 69, 192, 78],
    [582, 71, 648, 107],
    [586, 66, 408, 99],
    [590, 74, 360, 86],
    [592, 73, 552, 110],
    [595, 69, 408, 95],
    [598, 68, 192, 78],
    [599, 69, 624, 107],
    [603, 73, 408, 99],
    [606, 78, 360, 86],
    [608, 76, 600, 110],
    [611, 73, 480, 95],
    [614, 68, 480, 78],
    [617, 71, 192, 107],
    [618, 73, 576, 99],
    [622, 76, 360, 86],
    [624, 71, 480, 110],
    [627, 68, 384, 95],
    [629, 66, 192, 78],
    [630, 68, 552, 107],
    [634, 64, 408, 99],
    [636, 68, 528, 86],
    [640, 70, 600, 110],
    [643, 66, 336, 95],
    [645, 65, 192, 78],
    [646, 66, 648, 107],
    [650, 63, 408, 99],
    [654, 70, 360, 86],
    [656, 71, 552, 110],
    [659, 66, 408, 95],
    [662, 63, 192, 78],
    [663, 66, 624, 107],
    [667, 70, 408, 99],
    [670, 71, 360, 86],
    [672, 70, 600, 110],
    [675, 73, 480, 95],
    [678, 70, 480, 78],
    [681, 68, 192, 107],
    [682, 66, 576, 99],
    [686, 61, 360, 86],
    [688, 65, 480, 110],
    [691, 68, 384, 95],
    [693, 63, 192, 78],
    [694, 65, 552, 107],
    [698, 61, 408, 99],
    [700, 68, 528, 86],
    [704, 71, 600, 110],
    [707, 68, 336, 95],
    [709, 66, 192, 78],
    [710, 68, 648, 107],
    [714, 63, 408, 99],
    [718, 71, 360, 86],
    [720, 70, 552, 110],
    [723, 66, 408, 95],
    [726, 65, 192, 78],
    [727, 66, 624, 107],
    [731, 70, 408, 99],
    [734, 75, 360, 86],
    [736, 73, 600, 110],
    [739, 70, 480, 95],
    [742, 65, 480, 78],
    [745, 68, 192, 107],
    [746, 70, 576, 99],
    [750, 73, 360, 86],
    [752, 68, 480, 110],
    [755, 65, 384, 95],
    [757, 63, 192, 78],
    [758, 65, 552, 107],
    [762, 61, 408, 99],
    [764, 65, 528, 86],
  ],
  [
    [0, 57, 422, 100],
    [2, 60, 422, 84],
    [4, 64, 696, 93],
    [9, 62, 662, 106],
    [12, 60, 662, 94],
    [15, 57, 182, 88],
    [16, 53, 422, 100],
    [18, 57, 662, 84],
    [21, 60, 696, 93],
    [25, 64, 662, 106],
    [28, 60, 662, 94],
    [31, 57, 182, 88],
    [32, 60, 422, 100],
    [34, 59, 662, 84],
    [37, 55, 662, 93],
    [40, 52, 696, 106],
    [44, 55, 662, 94],
    [47, 60, 182, 88],
    [48, 55, 422, 100],
    [50, 59, 422, 84],
    [52, 62, 696, 93],
    [56, 64, 662, 106],
    [59, 62, 662, 94],
    [62, 59, 422, 88],
    [64, 62, 422, 100],
    [66, 57, 422, 84],
    [68, 53, 696, 93],
    [73, 57, 662, 106],
    [76, 60, 662, 94],
    [79, 62, 182, 88],
    [80, 57, 422, 100],
    [82, 64, 662, 84],
    [85, 60, 696, 93],
    [89, 59, 662, 106],
    [92, 57, 662, 94],
    [95, 60, 182, 88],
    [96, 52, 422, 100],
    [98, 55, 662, 84],
    [101, 59, 662, 93],
    [104, 64, 696, 106],
    [108, 62, 662, 94],
    [111, 59, 182, 88],
    [112, 55, 422, 100],
    [114, 62, 422, 84],
    [116, 59, 696, 93],
    [120, 57, 662, 106],
    [123, 55, 662, 94],
    [126, 59, 422, 88],
    [128, 60, 422, 100],
    [130, 63, 422, 84],
    [132, 67, 696, 93],
    [137, 65, 662, 106],
    [140, 63, 662, 94],
    [143, 60, 182, 88],
    [144, 56, 422, 100],
    [146, 60, 662, 84],
    [149, 63, 696, 93],
    [153, 67, 662, 106],
    [156, 63, 662, 94],
    [159, 60, 182, 88],
    [160, 63, 422, 100],
    [162, 62, 662, 84],
    [165, 58, 662, 93],
    [168, 55, 696, 106],
    [172, 58, 662, 94],
    [175, 63, 182, 88],
    [176, 58, 422, 100],
    [178, 62, 422, 84],
    [180, 65, 696, 93],
    [184, 67, 662, 106],
    [187, 65, 662, 94],
    [190, 62, 422, 88],
    [192, 65, 422, 100],
    [194, 60, 422, 84],
    [196, 56, 696, 93],
    [201, 60, 662, 106],
    [204, 63, 662, 94],
    [207, 65, 182, 88],
    [208, 60, 422, 100],
    [210, 67, 662, 84],
    [213, 63, 696, 93],
    [217, 62, 662, 106],
    [220, 60, 662, 94],
    [223, 63, 182, 88],
    [224, 55, 422, 100],
    [226, 58, 662, 84],
    [229, 62, 662, 93],
    [232, 67, 696, 106],
    [236, 65, 662, 94],
    [239, 62, 182, 88],
    [240, 58, 422, 100],
    [242, 65, 422, 84],
    [244, 62, 696, 93],
    [248, 60, 662, 106],
    [251, 58, 662, 94],
    [254, 62, 422, 88],
    [256, 63, 422, 100],
    [258, 66, 422, 84],
    [260, 70, 696, 93],
    [265, 68, 662, 106],
    [268, 66, 662, 94],
    [271, 63, 182, 88],
    [272, 59, 422, 100],
    [274, 63, 662, 84],
    [277, 66, 696, 93],
    [281, 70, 662, 106],
    [284, 66, 662, 94],
    [287, 63, 182, 88],
    [288, 66, 422, 100],
    [290, 65, 662, 84],
    [293, 61, 662, 93],
    [296, 58, 696, 106],
    [300, 61, 662, 94],
    [303, 66, 182, 88],
    [304, 61, 422, 100],
    [306, 65, 422, 84],
    [308, 68, 696, 93],
    [312, 70, 662, 106],
    [315, 68, 662, 94],
    [318, 65, 422, 88],
    [320, 68, 422, 100],
    [322, 63, 422, 84],
    [324, 59, 696, 93],
    [329, 63, 662, 106],
    [332, 66, 662, 94],
    [335, 68, 182, 88],
    [336, 63, 422, 100],
    [338, 70, 662, 84],
    [341, 66, 696, 93],
    [345, 65, 662, 106],
    [348, 63, 662, 94],
    [351, 66, 182, 88],
    [352, 58, 422, 100],
    [354, 61, 662, 84],
    [357, 65, 662, 93],
    [360, 70, 696, 106],
    [364, 68, 662, 94],
    [367, 65, 182, 88],
    [368, 61, 422, 100],
    [370, 68, 422, 84],
    [372, 65, 696, 93],
    [376, 63, 662, 106],
    [379, 61, 662, 94],
    [382, 65, 422, 88],
    [384, 66, 422, 100],
    [386, 69, 422, 84],
    [388, 73, 696, 93],
    [393, 71, 662, 106],
    [396, 69, 662, 94],
    [399, 66, 182, 88],
    [400, 62, 422, 100],
    [402, 66, 662, 84],
    [405, 69, 696, 93],
    [409, 73, 662, 106],
    [412, 69, 662, 94],
    [415, 66, 182, 88],
    [416, 69, 422, 100],
    [418, 68, 662, 84],
    [421, 64, 662, 93],
    [424, 61, 696, 106],
    [428, 64, 662, 94],
    [431, 69, 182, 88],
    [432, 64, 422, 100],
    [434, 68, 422, 84],
    [436, 71, 696, 93],
    [440, 73, 662, 106],
    [443, 71, 662, 94],
    [446, 68, 422, 88],
    [448, 71, 422, 100],
    [450, 66, 422, 84],
    [452, 62, 696, 93],
    [457, 66, 662, 106],
    [460, 69, 662, 94],
    [463, 71, 182, 88],
    [464, 66, 422, 100],
    [466, 73, 662, 84],
    [469, 69, 696, 93],
    [473, 68, 662, 106],
    [476, 66, 662, 94],
    [479, 69, 182, 88],
    [480, 61, 422, 100],
    [482, 64, 662, 84],
    [485, 68, 662, 93],
    [488, 73, 696, 106],
    [492, 71, 662, 94],
    [495, 68, 182, 88],
    [496, 64, 422, 100],
    [498, 71, 422, 84],
    [500, 68, 696, 93],
    [504, 66, 662, 106],
    [507, 64, 662, 94],
    [510, 68, 422, 88],
    [512, 54, 422, 100],
    [514, 57, 422, 84],
    [516, 61, 696, 93],
    [521, 59, 662, 106],
    [524, 57, 662, 94],
    [527, 54, 182, 88],
    [528, 50, 422, 100],
    [530, 54, 662, 84],
    [533, 57, 696, 93],
    [537, 61, 662, 106],
    [540, 57, 662, 94],
    [543, 54, 182, 88],
    [544, 57, 422, 100],
    [546, 56, 662, 84],
    [549, 52, 662, 93],
    [552, 49, 696, 106],
    [556, 52, 662, 94],
    [559, 57, 182, 88],
    [560, 52, 422, 100],
    [562, 56, 422, 84],
    [564, 59, 696, 93],
    [568, 61, 662, 106],
    [571, 59, 662, 94],
    [574, 56, 422, 88],
    [576, 59, 422, 100],
    [578, 54, 422, 84],
    [580, 50, 696, 93],
    [585, 54, 662, 106],
    [588, 57, 662, 94],
    [591, 59, 182, 88],
    [592, 54, 422, 100],
    [594, 61, 662, 84],
    [597, 57, 696, 93],
    [601, 56, 662, 106],
    [604, 54, 662, 94],
    [607, 57, 182, 88],
    [608, 49, 422, 100],
    [610, 52, 662, 84],
    [613, 56, 662, 93],
    [616, 61, 696, 106],
    [620, 59, 662, 94],
    [623, 56, 182, 88],
    [624, 52, 422, 100],
    [626, 59, 422, 84],
    [628, 56, 696, 93],
    [632, 54, 662, 106],
    [635, 52, 662, 94],
    [638, 56, 422, 88],
    [640, 51, 422, 100],
    [642, 54, 422, 84],
    [644, 58, 696, 93],
    [649, 56, 662, 106],
    [652, 54, 662, 94],
    [655, 51, 182, 88],
    [656, 47, 422, 100],
    [658, 51, 662, 84],
    [661, 54, 696, 93],
    [665, 58, 662, 106],
    [668, 54, 662, 94],
    [671, 51, 182, 88],
    [672, 54, 422, 100],
    [674, 53, 662, 84],
    [677, 49, 662, 93],
    [680, 46, 696, 106],
    [684, 49, 662, 94],
    [687, 54, 182, 88],
    [688, 49, 422, 100],
    [690, 53, 422, 84],
    [692, 56, 696, 93],
    [696, 58, 662, 106],
    [699, 56, 662, 94],
    [702, 53, 422, 88],
    [704, 56, 422, 100],
    [706, 51, 422, 84],
    [708, 47, 696, 93],
    [713, 51, 662, 106],
    [716, 54, 662, 94],
    [719, 56, 182, 88],
    [720, 51, 422, 100],
    [722, 58, 662, 84],
    [725, 54, 696, 93],
    [729, 53, 662, 106],
    [732, 51, 662, 94],
    [735, 54, 182, 88],
    [736, 46, 422, 100],
    [738, 49, 662, 84],
    [741, 53, 662, 93],
    [744, 58, 696, 106],
    [748, 56, 662, 94],
    [751, 53, 182, 88],
    [752, 49, 422, 100],
    [754, 56, 422, 84],
    [756, 53, 696, 93],
    [760, 51, 662, 106],
    [763, 49, 662, 94],
    [766, 53, 422, 88],
  ],
  [
    [0, 36, 204, 118],
    [4, 36, 204, 104],
    [8, 36, 204, 114],
    [12, 36, 204, 105],
    [16, 36, 204, 118],
    [20, 36, 204, 104],
    [24, 36, 204, 114],
    [28, 36, 204, 105],
    [32, 36, 204, 118],
    [36, 36, 204, 104],
    [40, 36, 204, 114],
    [44, 36, 204, 105],
    [48, 36, 204, 118],
    [52, 36, 204, 104],
    [56, 36, 204, 114],
    [60, 36, 204, 105],
    [64, 36, 204, 118],
    [68, 36, 204, 104],
    [72, 36, 204, 114],
    [76, 36, 204, 105],
    [80, 36, 204, 118],
    [84, 36, 204, 104],
    [88, 36, 204, 114],
    [92, 36, 204, 105],
    [96, 36, 204, 118],
    [100, 36, 204, 104],
    [104, 36, 204, 114],
    [108, 36, 204, 105],
    [112, 36, 204, 118],
    [116, 36, 204, 104],
    [120, 36, 204, 114],
    [124, 36, 204, 105],
    [128, 36, 204, 118],
    [132, 36, 204, 104],
    [136, 36, 204, 114],
    [140, 36, 204, 105],
    [144, 36, 204, 118],
    [148, 36, 204, 104],
    [152, 36, 204, 114],
    [156, 36, 204, 105],
    [160, 36, 204, 118],
    [164, 36, 204, 104],
    [168, 36, 204, 114],
    [172, 36, 204, 105],
    [176, 36, 204, 118],
    [180, 36, 204, 104],
    [184, 36, 204, 114],
    [188, 36, 204, 105],
    [192, 36, 204, 118],
    [196, 36, 204, 104],
    [200, 36, 204, 114],
    [204, 36, 204, 105],
    [208, 36, 204, 118],
    [212, 36, 204, 104],
    [216, 36, 204, 114],
    [220, 36, 204, 105],
    [224, 36, 204, 118],
    [228, 36, 204, 104],
    [232, 36, 204, 114],
    [236, 36, 204, 105],
    [240, 36, 204, 118],
    [244, 36, 204, 104],
    [248, 36, 204, 114],
    [252, 36, 204, 105],
  ],
  [
    [4, 38, 204, 115],
    [12, 38, 204, 120],
    [20, 38, 204, 115],
    [28, 38, 204, 120],
    [36, 38, 204, 115],
    [44, 38, 204, 120],
    [52, 38, 204, 115],
    [60, 38, 204, 120],
    [68, 38, 204, 115],
    [76, 38, 204, 120],
    [84, 38, 204, 115],
    [92, 38, 204, 120],
    [100, 38, 204, 115],
    [108, 38, 204, 120],
    [116, 38, 204, 115],
    [124, 38, 204, 120],
    [132, 38, 204, 115],
    [140, 38, 204, 120],
    [148, 38, 204, 115],
    [156, 38, 204, 120],
    [164, 38, 204, 115],
    [172, 38, 204, 120],
    [180, 38, 204, 115],
    [188, 38, 204, 120],
    [196, 38, 204, 115],
    [204, 38, 204, 120],
    [212, 38, 204, 115],
    [220, 38, 204, 120],
    [228, 38, 204, 115],
    [236, 38, 204, 120],
    [244, 38, 204, 115],
    [252, 38, 204, 120],
  ],
  [
    [0, 42, 204, 75],
    [1, 42, 204, 53],
    [3, 42, 204, 58],
    [4, 42, 204, 75],
    [5, 42, 204, 53],
    [7, 42, 204, 58],
    [8, 42, 204, 75],
    [9, 42, 204, 53],
    [11, 42, 204, 58],
    [12, 42, 204, 75],
    [13, 42, 204, 53],
    [15, 42, 204, 58],
    [16, 42, 204, 75],
    [17, 42, 204, 53],
    [19, 42, 204, 58],
    [20, 42, 204, 75],
    [21, 42, 204, 53],
    [23, 42, 204, 58],
    [24, 42, 204, 75],
    [25, 42, 204, 53],
    [27, 42, 204, 58],
    [28, 42, 204, 75],
    [29, 42, 204, 53],
    [31, 42, 204, 58],
    [32, 42, 204, 75],
    [33, 42, 204, 53],
    [35, 42, 204, 58],
    [36, 42, 204, 75],
    [37, 42, 204, 53],
    [39, 42, 204, 58],
    [40, 42, 204, 75],
    [41, 42, 204, 53],
    [43, 42, 204, 58],
    [44, 42, 204, 75],
    [45, 42, 204, 53],
    [47, 42, 204, 58],
    [48, 42, 204, 75],
    [49, 42, 204, 53],
    [51, 42, 204, 58],
    [52, 42, 204, 75],
    [53, 42, 204, 53],
    [55, 42, 204, 58],
    [56, 42, 204, 75],
    [57, 42, 204, 53],
    [59, 42, 204, 58],
    [60, 42, 204, 75],
    [61, 42, 204, 53],
    [63, 42, 204, 58],
    [64, 42, 204, 75],
    [65, 42, 204, 53],
    [67, 42, 204, 58],
    [68, 42, 204, 75],
    [69, 42, 204, 53],
    [71, 42, 204, 58],
    [72, 42, 204, 75],
    [73, 42, 204, 53],
    [75, 42, 204, 58],
    [76, 42, 204, 75],
    [77, 42, 204, 53],
    [79, 42, 204, 58],
    [80, 42, 204, 75],
    [81, 42, 204, 53],
    [83, 42, 204, 58],
    [84, 42, 204, 75],
    [85, 42, 204, 53],
    [87, 42, 204, 58],
    [88, 42, 204, 75],
    [89, 42, 204, 53],
    [91, 42, 204, 58],
    [92, 42, 204, 75],
    [93, 42, 204, 53],
    [95, 42, 204, 58],
    [96, 42, 204, 75],
    [97, 42, 204, 53],
    [99, 42, 204, 58],
    [100, 42, 204, 75],
    [101, 42, 204, 53],
    [103, 42, 204, 58],
    [104, 42, 204, 75],
    [105, 42, 204, 53],
    [107, 42, 204, 58],
    [108, 42, 204, 75],
    [109, 42, 204, 53],
    [111, 42, 204, 58],
    [112, 42, 204, 75],
    [113, 42, 204, 53],
    [115, 42, 204, 58],
    [116, 42, 204, 75],
    [117, 42, 204, 53],
    [119, 42, 204, 58],
    [120, 42, 204, 75],
    [121, 42, 204, 53],
    [123, 42, 204, 58],
    [124, 42, 204, 75],
    [125, 42, 204, 53],
    [127, 42, 204, 58],
  ],
  [
    [2, 46, 204, 84],
    [6, 46, 204, 95],
    [10, 46, 204, 82],
    [14, 46, 204, 96],
    [18, 46, 204, 84],
    [22, 46, 204, 95],
    [26, 46, 204, 82],
    [30, 46, 204, 96],
    [34, 46, 204, 84],
    [38, 46, 204, 95],
    [42, 46, 204, 82],
    [46, 46, 204, 96],
    [50, 46, 204, 84],
    [54, 46, 204, 95],
    [58, 46, 204, 82],
    [62, 46, 204, 96],
    [66, 46, 204, 84],
    [70, 46, 204, 95],
    [74, 46, 204, 82],
    [78, 46, 204, 96],
    [82, 46, 204, 84],
    [86, 46, 204, 95],
    [90, 46, 204, 82],
    [94, 46, 204, 96],
    [98, 46, 204, 84],
    [102, 46, 204, 95],
    [106, 46, 204, 82],
    [110, 46, 204, 96],
    [114, 46, 204, 84],
    [118, 46, 204, 95],
    [122, 46, 204, 82],
    [126, 46, 204, 96],
  ],
  [
    [59, 45, 204, 85],
    [61, 45, 204, 94],
    [62, 45, 204, 104],
    [63, 45, 204, 114],
    [122, 45, 204, 92],
    [123, 45, 204, 77],
    [125, 45, 204, 96],
    [127, 45, 204, 116],
  ],
];
const timeline = tracks.map(
  (row) =>
    new Map(
      row.map(([step, pitch, len, v], i) => [
        step,
        { pitch, len, v, index: i % 6 },
      ]),
    ),
);

const LOOP_STEPS = 128,
  SOURCE_BPM = 113,
  STEP_SEC = 60 / SOURCE_BPM / 4,
  LOOP_SECONDS = LOOP_STEPS * STEP_SEC;
const variantLabels = ["Original", "+3", "+6", "+9", "−3", "−6"];
function melodyEvent(key, bar, tick) {
  const localStep = (bar * 16 + tick) % LOOP_STEPS;
  const ev = timeline[key === "melody" ? 0 : 1].get(
    state.variants[key] * LOOP_STEPS + localStep,
  );
  if (!ev) return null;
  return {
    midi: ev.pitch,
    variant: state.variants[key],
    index: ev.index,
    velocity: ev.v / 100,
    duration: (ev.len * 60) / (960 * state.bpm),
    harmonyMidi: null,
  };
}
function drumVelocity(i, bar, tick) {
  return (timeline[i + 2].get((bar * 16 + tick) % LOOP_STEPS)?.v || 0) / 120;
}
const idleHint = "Toggle a drum ring · Select a melody";
let noteEls = { melody: [], bass: [] },
  drumEls = [],
  drumHand,
  synthOutline,
  drag = null;
const fxControls = {};
const FX_CX = 834.244,
  FX_CY = 473.526,
  FX_R = 218.55;
const FX_SPECS = [
  { key: "chorus", label: "Chorus", start: -204, end: -96, x: 588, y: 354 },
  { key: "delay", label: "Delay", start: -84, end: 24, x: 1090, y: 354 },
  { key: "drive", label: "Drive", start: 36, end: 144, x: 834.244, y: 718 },
];

function el(tag, attrs = {}, parent) {
  const x = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) x.setAttribute(k, v);
  if (parent) parent.appendChild(x);
  return x;
}
function label(g, str, x, y, extra = {}) {
  const t = el(
    "text",
    { x, y, "text-anchor": "middle", class: "label", ...extra },
    g,
  );
  t.textContent = str;
  return t;
}
function apply(elm, attrs) {
  for (const [key, val] of Object.entries(attrs)) elm.setAttribute(key, val);
}
function btn(e, label, handler) {
  apply(e, { role: "button", tabindex: "0", "aria-label": label });
  e.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter" || ev.key === " ") {
      ev.preventDefault();
      handler(ev);
    }
  });
  e.addEventListener("click", handler);
}
function polar(r, a) {
  return [Math.cos(a) * r, Math.sin(a) * r];
}
function arc(r0, r1, a0, a1) {
  const p = polar(r1, a0),
    q = polar(r1, a1),
    r = polar(r0, a1),
    s = polar(r0, a0);
  return `M${p} A${r1} ${r1} 0 0 1 ${q} L${r} A${r0} ${r0} 0 0 0 ${s} Z`;
}
function waveShape(lobes, r, amp, phase = 0) {
  let s = "";
  for (let i = 0; i <= 144; i++) {
    const a = (i / 144) * Math.PI * 2,
      rad = r + amp * Math.sin(lobes * a + phase),
      x = Math.cos(a) * rad,
      y = Math.sin(a) * rad;
    s += (i ? "L" : "M") + x.toFixed(2) + " " + y.toFixed(2) + " ";
  }
  return s + "Z";
}
function build() {
  const p = Array.from(field.firstElementChild.children);
  function wrap(items, id) {
    const g = el("g", { id }, null);
    items[0].before(g);
    items.forEach((n) => g.append(n));
    return g;
  }
  const play = wrap(p.slice(2, 4), "play"),
    stop = wrap(p.slice(4, 6), "stop");
  play.lastElementChild.dataset.rest = play.lastElementChild.getAttribute("d");
  for (const [g, title] of [
    [play, "Play / Pause"],
    [stop, "Stop"],
  ]) {
    apply(g, { role: "button", tabindex: 0, "aria-label": title });
    g.onkeydown = (e) => {
      if (["Enter", " "].includes(e.key)) {
        e.preventDefault();
        g.onclick();
      }
    };
  }
  for (let i = 0; i < 5; i++) {
    const segments = p.slice(10 + i * 6, 16 + i * 6),
      ring = wrap(segments, "ring" + i);
    ring.classList.add("drum-ring");
    segments.forEach((n) => n.classList.add("ring-segment"));
    btn(ring, names[i], () => {
      state.drumEnabled[i] = !state.drumEnabled[i];
      render();
    });
    drumEls.push({ ring, segments });
  }
  p[40].id = "drum-center";
  btn(p[40], "All drums", () => {
    state.drumEnabled.fill(!layerCount());
    render();
  });
  for (const key of ["melody", "bass"]) {
    const pads = key === "melody" ? p.slice(42, 48) : p.slice(49, 55);
    const seq = wrap(pads, key);
    seq.classList.add("melody-sequence");
    if (key === "bass") pads.reverse();
    noteEls[key] = pads.map((shape, i) => {
      shape.classList.add("melody-pad");
      btn(
        shape,
        (key === "melody" ? "Melody 1" : "Melody 2") + " · " + variantLabels[i],
        () => {
          selectVariant(key, i);
          render();
          if (state.playing && sampleClips[key][i])
            setHint(
              (key === "melody" ? "Melody 1" : "Melody 2") +
                " · " +
                variantLabels[i],
            );
        },
      );
      const tip = el("title", {}, shape);
      tip.textContent = variantLabels[i];
      return { shape };
    });
  }

  synthOutline = p[56];
  synthOutline.dataset.rest = synthOutline.getAttribute("d");
  const visualizer = wrap(p.slice(56, 59), "visualizer");
  visualizer.setAttribute("aria-hidden", "true");
  p[55].remove();

  for (const i of [59, 60, 61, 62, 63]) p[i].remove();
  buildEffects(field.firstElementChild);
  render();
}
function layout() {}
function setHint(text, sticky = false) {
  const h = $("hint");
  h.textContent = text;
  h.hidden = !sticky;
  clearTimeout(setHint.t);
  if (!sticky)
    setHint.t = setTimeout(() => {
      h.textContent = idleHint;
      h.hidden = true;
    }, 3300);
}
function render() {
  for (let r = 0; r < 5; r++) {
    const active = state.drumEnabled[r],
      ring = drumEls[r];
    ring.ring.setAttribute("aria-pressed", String(active));
    ring.segments.forEach((p, n) => {
      const current = state.playing && state.step === n && active;
      const hit = current && state.drumHits[r];
      apply(p, {
        fill: active ? (hit ? "#fff1b1" : colors.drums) : "#59471d",
        opacity: active ? 1 : 0.64,
      });
    });
  }

  $("drum-center").setAttribute(
    "fill",
    layerCount() ? colors.drums : "#59471d",
  );
  if (drumHand) {
    drumHand.setAttribute(
      "transform",
      "rotate(" + (Math.max(0, state.step) + 0.5) * 60 + ")",
    );
    drumHand.setAttribute(
      "opacity",
      state.playing && layerCount() ? ".8" : "0",
    );
  }
  for (const key of ["melody", "bass"]) {
    noteEls[key].forEach((item, i) => {
      const active = state.variants[key] === i,
        age = state.position - state.noteHits[key][i];
      const current = state.playing && age >= 0 && age < 2,
        previous = state.playing && age >= 2 && age <= 3;

      apply(item.shape, {
        fill: current
          ? colors[key]
          : previous || active
            ? dark[key]
            : "#161616",
        "fill-opacity": current ? 1 : previous ? 0.55 : active ? 0.75 : 1,
        "stroke-width": active ? 5.4 : 2.98026,
        "aria-pressed": String(active),
      });
    });
  }
  const center = "translate(834.244 473.526) scale(.99342)";
  if (!state.playing) {
    synthOutline.removeAttribute("transform");
    synthOutline.setAttribute("d", synthOutline.dataset.rest);
  } else synthOutline.setAttribute("transform", center);
  renderEffects();
  $("play").firstElementChild.setAttribute(
    "fill",
    state.playing ? colors.bass : "#F8F8F6",
  );
  $("play").lastElementChild.setAttribute(
    "d",
    state.playing
      ? "M1171 92h5v18h-5Z M1180 92h5v18h-5Z"
      : $("play").lastElementChild.dataset.rest,
  );
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const radians = (degrees) => (degrees * Math.PI) / 180;
function fxPoint(degrees, r = FX_R) {
  const a = radians(degrees);
  return [FX_CX + Math.cos(a) * r, FX_CY + Math.sin(a) * r];
}
function fxArc(a, b) {
  const [x, y] = fxPoint(a),
    [ex, ey] = fxPoint(b);
  return (
    "M" + x + " " + y + " A" + FX_R + " " + FX_R + " 0 0 1 " + ex + " " + ey
  );
}
function fxValueAt(x, y, control) {
  const angle = (Math.atan2(y - FX_CY, x - FX_CX) * 180) / Math.PI,
    mid = (control.start + control.end) / 2;
  const unwrapped = mid + (((angle - mid + 540) % 360) - 180);
  return (
    Math.round(
      100 *
        clamp(
          (unwrapped - control.start) / (control.end - control.start),
          0,
          1,
        ),
    ) / 100
  );
}
function fxSet(key, value) {
  state[key] = Math.round(100 * clamp(value, 0, 1)) / 100;
  updateEffects();
  renderEffects();
}
function fxPointer(e, control) {
  const matrix = field.getScreenCTM();
  if (!matrix) return;
  const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(
    matrix.inverse(),
  );
  fxSet(control.key, fxValueAt(point.x, point.y, control));
}
function buildEffects(parent) {
  const root = el("g", { id: "effects", "aria-label": "Effects" }, parent);
  for (const spec of FX_SPECS) {
    const g = el(
      "g",
      {
        class: "fx-control",
        role: "slider",
        tabindex: "0",
        "aria-label": spec.label,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": 0,
        "data-effect": spec.key,
      },
      root,
    );
    const track = el(
      "path",
      { d: fxArc(spec.start, spec.end), class: "fx-track" },
      g,
    );
    const active = el("path", { class: "fx-active" }, g);
    const hit = el(
      "path",
      { d: fxArc(spec.start, spec.end), class: "fx-hit" },
      g,
    );
    const knob = el("circle", { r: 9.5, class: "fx-handle" }, g);
    const value = el(
      "text",
      {
        x: spec.x,
        y: spec.y,
        "text-anchor": "middle",
        class: "fx-value",
        "aria-hidden": "true",
      },
      g,
    );
    fxControls[spec.key] = { ...spec, g, track, active, hit, knob, value };
    const control = fxControls[spec.key];
    g.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      e.preventDefault();
      g.setPointerCapture(e.pointerId);
      drag = { control, pointer: e.pointerId };
      g.classList.add("dragging");
      fxPointer(e, control);
    });
    g.addEventListener("keydown", (e) => {
      const delta = {
        ArrowUp: 0.05,
        ArrowRight: 0.05,
        ArrowDown: -0.05,
        ArrowLeft: -0.05,
      }[e.key];
      if (delta !== undefined) {
        e.preventDefault();
        fxSet(spec.key, state[spec.key] + delta);
      } else if (e.key === "Home" || e.key === "End") {
        e.preventDefault();
        fxSet(spec.key, e.key === "Home" ? 0 : 1);
      }
    });
  }
}
function renderEffects() {
  for (const control of Object.values(fxControls)) {
    const value = state[control.key],
      a = control.start + (control.end - control.start) * value,
      [x, y] = fxPoint(a);
    control.active.setAttribute("d", value > 0 ? fxArc(control.start, a) : "");
    apply(control.knob, { cx: x, cy: y });
    control.value.textContent =
      control.label + " " + Math.round(value * 100) + "%";
    apply(control.g, {
      "aria-valuenow": Math.round(value * 100),
      "aria-valuetext": Math.round(value * 100) + "%",
    });
  }
}
field.addEventListener("pointermove", (e) => {
  if (drag && drag.pointer === e.pointerId) fxPointer(e, drag.control);
});
function endFXDrag(e) {
  if (drag && drag.pointer === e.pointerId) {
    drag.control.g.classList.remove("dragging");
    drag = null;
  }
}
field.addEventListener("pointerup", endFXDrag);
field.addEventListener("pointercancel", endFXDrag);

let audio = null,
  master,
  compressor,
  noiseBuffer,
  scheduler,
  nextTime = 0,
  nextStep = 0,
  visualTimers = new Set();
let bus, clean, driven, chorusWet, delayWet, feedback, echo;
const sampleClips = { melody: Array(6).fill(null), bass: Array(6).fill(null) },
  sampleVoices = { melody: null, bass: null };
const byteRequests = {},
  clipRequests = {},
  recordingPaths = { melody: "piano", bass: "lead" };
const recordingPath = (key, index) =>
  "audio/" +
  recordingPaths[key] +
  "-" +
  String(index + 1).padStart(2, "0") +
  ".wav";
let recordingIn,
  recordingDry,
  recordingDriven,
  recordingMaster,
  recordingChorus,
  recordingDelay,
  recordingFeedback,
  recordingEcho;
let transportOrigin = 0,
  transportStart = 0,
  pausedOffset = 0,
  starting = false,
  requestId = 0,
  prefetchStarted = false;
const SWITCH_FADE = 0.012,
  SEAM_FADE = 0.003;
const phaseAt = (t) =>
  ((Math.max(0, t - transportOrigin) % LOOP_SECONDS) + LOOP_SECONDS) %
  LOOP_SECONDS;
function fetchRecording(key, index) {
  const name = key + index;
  if (!byteRequests[name]) {
    byteRequests[name] = fetch(recordingPath(key, index))
      .then((res) => {
        if (!res.ok) throw Error("Missing audio: " + recordingPath(key, index));
        return res.arrayBuffer();
      })
      .catch((e) => {
        delete byteRequests[name];
        throw e;
      });
  }
  return byteRequests[name];
}
function readPcmWav(bytes) {
  const d = new DataView(bytes),
    str = (o, n) => String.fromCharCode(...new Uint8Array(bytes, o, n));
  if (d.byteLength < 44 || str(0, 4) !== "RIFF" || str(8, 4) !== "WAVE")
    throw Error("Invalid WAV file");
  let format, data;
  for (let p = 12; p + 8 <= d.byteLength; ) {
    const id = str(p, 4),
      len = d.getUint32(p + 4, true),
      start = p + 8;
    if (start + len > d.byteLength) throw Error("Incomplete WAV download");
    if (id === "fmt " && len >= 16)
      format = {
        type: d.getUint16(start, true),
        channels: d.getUint16(start + 2, true),
        rate: d.getUint32(start + 4, true),
        align: d.getUint16(start + 12, true),
        depth: d.getUint16(start + 14, true),
      };
    if (id === "data") data = { start, len };
    p = start + len + (len % 2);
  }
  if (
    !format ||
    !data ||
    format.type !== 1 ||
    format.depth !== 16 ||
    format.channels < 1 ||
    format.align !== format.channels * 2
  )
    throw Error("Unsupported WAV format");
  return { d, format, data, frames: Math.floor(data.len / format.align) };
}
function decodePcmClip(bytes) {
  const { d, format, data, frames } = readPcmWav(bytes),
    rate = format.rate,
    desired = Math.ceil(LOOP_SECONDS * rate),
    fade = Math.max(1, Math.round(SEAM_FADE * rate));
  if (Math.abs(frames - desired) > 2) throw Error("Incorrect loop length");
  const clip = audio.createBuffer(format.channels, desired, rate);
  for (let c = 0; c < format.channels; c++) {
    const dest = clip.getChannelData(c);
    for (let i = 0; i < Math.min(frames, desired); i++)
      dest[i] = d.getInt16(data.start + i * format.align + c * 2, true) / 32768;
    for (let i = 0; i < fade; i++) {
      dest[i] *= i / fade;
      dest[desired - 1 - i] *= i / fade;
    }
  }
  return clip;
}
async function getClip(key, index) {
  if (sampleClips[key][index]) return sampleClips[key][index];
  const name = key + index;
  if (!clipRequests[name]) {
    clipRequests[name] = fetchRecording(key, index)
      .then((bytes) => {
        const clip = decodePcmClip(bytes);
        sampleClips[key][index] = clip;
        delete byteRequests[name];
        delete clipRequests[name];
        return clip;
      })
      .catch((e) => {
        delete clipRequests[name];
        throw e;
      });
  }
  return clipRequests[name];
}
async function loadSamples() {
  while (true) {
    const m = state.variants.melody,
      b = state.variants.bass;
    await Promise.all([getClip("melody", m), getClip("bass", b)]);
    if (m === state.variants.melody && b === state.variants.bass) return;
  }
}
function preloadRest() {
  if (prefetchStarted) return;
  prefetchStarted = true;
  for (const key of ["melody", "bass"])
    (async () => {
      for (let i = 0; i < 6; i++)
        try {
          await getClip(key, i);
        } catch (e) {
          console.warn("Prefetch failed", e);
        }
    })();
}
function makeRecordingEffects() {
  const gain = (v) => {
    const g = audio.createGain();
    g.gain.value = v;
    return g;
  };
  recordingIn = gain(1);
  recordingDry = gain(1);
  recordingDriven = gain(0);
  const mix = gain(1);
  recordingMaster = gain(0.4 * state.volume);
  recordingMaster.connect(audio.destination);
  const shape = audio.createWaveShaper();
  shape.curve = Float32Array.from(
    { length: 4097 },
    (_, i) => 0.33 * Math.tanh(8 * (i / 2048 - 1)),
  );
  shape.oversample = "2x";
  recordingIn.connect(recordingDry).connect(mix);
  recordingIn.connect(shape).connect(recordingDriven).connect(mix);
  mix.connect(recordingMaster);
  recordingChorus = gain(0);
  recordingChorus.connect(recordingMaster);
  for (const side of [-1, 1]) {
    const tap = audio.createDelay(0.1),
      lfo = audio.createOscillator(),
      width = gain(0.0027),
      pan = audio.createStereoPanner();
    tap.delayTime.value = 0.019 + side * 0.004;
    lfo.frequency.value = 0.36 + side * 0.066;
    pan.pan.value = side * 0.87;
    lfo.connect(width).connect(tap.delayTime);
    lfo.start();
    mix.connect(tap).connect(pan).connect(recordingChorus);
  }
  recordingEcho = audio.createDelay(1);
  recordingEcho.delayTime.value = 45 / state.bpm;
  recordingFeedback = gain(0.28);
  recordingDelay = gain(0);
  const tone = audio.createBiquadFilter();
  tone.frequency.value = 3200;
  mix.connect(recordingEcho).connect(tone);
  tone.connect(recordingFeedback).connect(recordingEcho);
  tone.connect(recordingDelay).connect(recordingMaster);
}
function stopSample(key, t) {
  const voice = sampleVoices[key];
  if (!voice) return;
  sampleVoices[key] = null;
  const when = Math.max(t, voice.startAt),
    p = voice.gate.gain;
  p.cancelScheduledValues(when);
  p.setValueAtTime(clamp((when - voice.startAt) / SWITCH_FADE, 0, 1), when);
  p.linearRampToValueAtTime(0, when + SWITCH_FADE);
  voice.source.stop(when + SWITCH_FADE + 0.002);
}
function startSample(key, t) {
  if (!sampleClips[key][state.variants[key]]) return;
  stopSample(key, t);
  const source = audio.createBufferSource(),
    gate = audio.createGain();
  source.buffer = sampleClips[key][state.variants[key]];
  source.loop = true;
  source.loopStart = 0;
  source.loopEnd = LOOP_SECONDS;
  gate.gain.value = 0;
  gate.gain.setValueAtTime(0, t);
  gate.gain.linearRampToValueAtTime(1, t + SWITCH_FADE);
  source.connect(gate).connect(recordingIn);
  source.onended = () => {
    source.disconnect();
    gate.disconnect();
  };
  source.start(t, phaseAt(t));
  sampleVoices[key] = { source, gate, startAt: t };
}
function selectVariant(key, index) {
  const changed = state.variants[key] !== index;
  state.variants[key] = index;
  if (!state.playing) {
    if (!starting) void play();
    return;
  }
  if (!changed && sampleVoices[key]?.source.buffer === sampleClips[key][index])
    return;
  if (sampleClips[key][index])
    startSample(key, Math.max(audio.currentTime + 0.008, transportStart));
  else {
    setHint("Loading melody " + (index + 1) + "…", true);
    getClip(key, index)
      .then(() => {
        if (state.playing && state.variants[key] === index) {
          startSample(key, Math.max(audio.currentTime + 0.008, transportStart));
          setHint(idleHint);
        }
      })
      .catch((e) => {
        console.error(e);
        setHint("Audio load failed — press the pad again", true);
      });
  }
}
async function initSound() {
  if (!audio) {
    audio = new (window.AudioContext || window.webkitAudioContext)();
    const gain = (v) => {
      const g = audio.createGain();
      g.gain.value = v;
      return g;
    };
    master = gain(0.18);
    compressor = audio.createDynamicsCompressor();
    compressor.threshold.value = -16;
    compressor.ratio.value = 5;
    master.connect(compressor).connect(audio.destination);
    bus = gain(1);
    clean = gain(1);
    driven = gain(0);
    const mix = gain(1),
      shape = audio.createWaveShaper();
    shape.curve = Float32Array.from(
      { length: 4097 },
      (_, i) => 0.33 * Math.tanh(8 * (i / 2048 - 1)),
    );
    shape.oversample = "2x";
    bus.connect(clean).connect(mix);
    bus.connect(shape).connect(driven).connect(mix);
    mix.connect(master);
    chorusWet = gain(0);
    chorusWet.connect(master);
    for (const side of [-1, 1]) {
      const tap = audio.createDelay(0.1),
        lfo = audio.createOscillator(),
        width = gain(0.0027),
        pan = audio.createStereoPanner();
      tap.delayTime.value = 0.019 + side * 0.004;
      lfo.frequency.value = 0.36 + side * 0.066;
      pan.pan.value = side * 0.87;
      lfo.connect(width).connect(tap.delayTime);
      lfo.start();
      mix.connect(tap).connect(pan).connect(chorusWet);
    }
    echo = audio.createDelay(1);
    echo.delayTime.value = 45 / state.bpm;
    feedback = gain(0.28);
    delayWet = gain(0);
    const tone = audio.createBiquadFilter();
    tone.frequency.value = 3200;
    mix.connect(echo).connect(tone);
    tone.connect(feedback).connect(echo);
    tone.connect(delayWet).connect(master);
    noiseBuffer = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    makeRecordingEffects();
    updateEffects();
  }
  if (audio.state !== "running")
    await Promise.race([
      audio.resume(),
      new Promise((_, reject) =>
        setTimeout(
          () => reject(Error("Browser audio is blocked — press Play again")),
          5000,
        ),
      ),
    ]);
  if (audio.state !== "running")
    throw Error("Browser audio is blocked — press Play again");
  await loadSamples();
}
function updateEffects() {
  if (!audio) return;
  const smooth = (param, v) =>
    param.setTargetAtTime(v, audio.currentTime, 0.025);
  smooth(clean.gain, 1 - state.drive);
  smooth(driven.gain, state.drive);
  smooth(chorusWet.gain, 0.47 * state.chorus);
  smooth(delayWet.gain, 0.56 * state.delay);
  smooth(feedback.gain, 0.17 + 0.3 * state.delay);
  smooth(echo.delayTime, 45 / state.bpm);
  if (recordingMaster) {
    smooth(recordingMaster.gain, state.playing ? 0.4 * state.volume : 0);
    smooth(recordingDry.gain, 1 - state.drive);
    smooth(recordingDriven.gain, state.drive);
    smooth(recordingChorus.gain, 0.47 * state.chorus);
    smooth(recordingDelay.gain, 0.56 * state.delay);
    smooth(recordingFeedback.gain, 0.17 + 0.3 * state.delay);
    smooth(recordingEcho.delayTime, 45 / state.bpm);
  }
}
function route(g, fx = true) {
  g.connect(fx ? bus : master);
}

function drumTone(type, from, to, sweep, decay, gain, t, fx = false) {
  const o = audio.createOscillator(),
    g = audio.createGain();
  o.type = type;
  o.frequency.setValueAtTime(from, t);
  o.frequency.exponentialRampToValueAtTime(to, t + sweep);
  g.gain.setValueAtTime(Math.max(0.001, gain), t);
  g.gain.exponentialRampToValueAtTime(0.001, t + decay);
  o.connect(g);
  route(g, fx);
  o.start(t);
  o.stop(t + decay + 0.01);
}
function drumNoise(type, freq, q, decay, gain, t, fx = false) {
  const n = audio.createBufferSource(),
    f = audio.createBiquadFilter(),
    g = audio.createGain();
  n.buffer = noiseBuffer;
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = q;
  g.gain.setValueAtTime(Math.max(0.001, gain), t);
  g.gain.exponentialRampToValueAtTime(0.001, t + decay);
  n.connect(f).connect(g);
  route(g, fx);
  n.start(t);
  n.stop(t + decay + 0.012);
}
function drumSound(row, t, vel = 1) {
  if (row === 0) {
    drumTone("sine", 134, 46, 0.092, 0.26, 0.81 * vel, t);
    drumNoise("highpass", 1950, 0.7, 0.022, 0.085 * vel, t);
  } else if (row === 1) {
    drumNoise("bandpass", 1180, 0.65, 0.13, 0.24 * vel, t, true);
    drumNoise("bandpass", 1950, 0.85, 0.042, 0.2 * vel, t + 0.012, true);
    drumNoise("highpass", 2700, 0.55, 0.062, 0.18 * vel, t + 0.024, true);
    drumTone("triangle", 181, 128, 0.035, 0.075, 0.09 * vel, t);
  } else if (row === 2) {
    drumNoise("highpass", 7700, 0.55, 0.05, 0.13 * vel, t);
    drumTone("square", 6530, 5900, 0.014, 0.025, 0.014 * vel, t);
  } else if (row === 3) {
    drumNoise("highpass", 5500, 0.4, 0.23, 0.15 * vel, t, true);
    drumNoise("bandpass", 8250, 0.7, 0.17, 0.1 * vel, t);
  } else if (row === 4) {
    drumTone("triangle", 395, 162, 0.085, 0.16, 0.18 * vel, t, true);
    drumTone("sine", 680, 310, 0.026, 0.057, 0.07 * vel, t);
    drumNoise("bandpass", 2800, 1.0, 0.026, 0.075 * vel, t);
  }
}
function schedule() {
  if (!state.playing || !audio) return;
  while (nextTime < audio.currentTime + 0.09) {
    const position = nextStep,
      tick = position % 16,
      bar = Math.floor(position / 16);

    const hits = state.drumEnabled.map((on, i) => {
      const v = on ? drumVelocity(i, bar, tick) : 0;
      if (v) drumSound(i, nextTime, v * [0.75, 0.71, 0.64, 0.59, 0.65][i]);
      return v > 0;
    });
    const notes = {};
    for (const key of ["melody", "bass"]) {
      const event = melodyEvent(key, bar, tick);
      if (event) {
        notes[key] = event.index;
      }
    }
    const timer = setTimeout(
      () => {
        visualTimers.delete(timer);
        if (!state.playing) return;
        state.position = position;
        state.step = Math.floor((tick * 6) / 16);
        state.drumHits = hits;
        for (const key of Object.keys(notes))
          state.noteHits[key][notes[key]] = position;
        render();
        $("status").textContent = "Looping";
      },
      Math.max(0, (nextTime - audio.currentTime) * 1000),
    );
    visualTimers.add(timer);
    nextStep++;
    nextTime = transportOrigin + nextStep * STEP_SEC;
  }
}
async function play() {
  if (state.playing) {
    pause();
    return;
  }
  if (starting) return;
  starting = true;
  const request = ++requestId;
  setHint("Loading original recordings…", true);
  try {
    await initSound();
    if (request !== requestId) return;
    state.playing = true;
    transportStart = audio.currentTime + 0.06;
    transportOrigin = transportStart - pausedOffset;
    nextStep = Math.ceil(pausedOffset / STEP_SEC - 1e-8);
    nextTime = transportOrigin + nextStep * STEP_SEC;
    master.gain.setTargetAtTime(0.18, audio.currentTime, 0.025);
    updateEffects();
    for (const key of ["melody", "bass"]) startSample(key, transportStart);
    preloadRest();
    scheduler = setInterval(schedule, 25);
    schedule();
    render();
    setHint(idleHint);
    $("status").textContent = "Playing";
  } catch (e) {
    console.error(e);
    if (request === requestId) {
      pause(false);
      setHint(e.message || "Audio could not load — press Play again", true);
      $("status").textContent = "Audio unavailable";
    }
  } finally {
    if (request === requestId) starting = false;
  }
}
function pause(reset = false) {
  requestId++;
  starting = false;
  if (state.playing && audio)
    pausedOffset = Math.max(0, audio.currentTime - transportOrigin);
  state.playing = false;
  clearInterval(scheduler);
  for (const timer of visualTimers) clearTimeout(timer);
  visualTimers.clear();
  if (audio) {
    const t = audio.currentTime;
    for (const key of ["melody", "bass"]) stopSample(key, t);
    master.gain.setTargetAtTime(0, t, 0.025);
    updateEffects();
  }
  if (reset) {
    pausedOffset = 0;
    state.step = -1;
    state.position = -1;
    state.drumHits.fill(false);
    for (const key of ["melody", "bass"]) state.noteHits[key].fill(-100);
  }
  render();
  setHint(idleHint);
  $("status").textContent = reset ? "Ready to play" : "Paused";
}
build();
$("play").onclick = play;
$("stop").onclick = () => pause(true);

for (const key of ["melody", "bass"])
  fetchRecording(key, 0).catch((e) => console.warn(e));
$("bpm").value = SOURCE_BPM;
$("bpm").readOnly = true;
$("bpm").classList.add("edited");
$("bpm").title = "113 BPM · original recording tempo";

const phaseKeyCodes = {
  q: "KeyQ",
  w: "KeyW",
  e: "KeyE",
  r: "KeyR",
  t: "KeyT",
  y: "KeyY",
  й: "KeyQ",
  ц: "KeyW",
  у: "KeyE",
  к: "KeyR",
  е: "KeyT",
  н: "KeyY",
  a: "KeyA",
  s: "KeyS",
  d: "KeyD",
  f: "KeyF",
  g: "KeyG",
  h: "KeyH",
  ф: "KeyA",
  ы: "KeyS",
  в: "KeyD",
  а: "KeyF",
  п: "KeyG",
  р: "KeyH",
};
const phaseMelody1 = ["KeyQ", "KeyW", "KeyE", "KeyR", "KeyT", "KeyY"];
const phaseMelody2 = ["KeyA", "KeyS", "KeyD", "KeyF", "KeyG", "KeyH"];

function phaseClick(element) {
  element?.dispatchEvent(
    new MouseEvent("click", {
      bubbles: true,
      cancelable: true,
      view: window,
    }),
  );
}
document.addEventListener("keydown", (e) => {
  if (
    e.defaultPrevented ||
    e.repeat ||
    e.isComposing ||
    e.ctrlKey ||
    e.metaKey ||
    e.altKey
  )
    return;
  const target = e.target;
  if (
    target?.isContentEditable ||
    (["INPUT", "TEXTAREA", "SELECT"].includes(target?.tagName) &&
      !target.readOnly)
  )
    return;

  const key = String(e.key || "").toLowerCase();
  const code =
    e.code && e.code !== "Unidentified"
      ? e.code
      : phaseKeyCodes[key] || (/^[0-5]$/.test(key) ? "Digit" + key : "");

  if (code === "Space" && target === document.body) {
    e.preventDefault();
    play();
    return;
  }

  const digit = /^(?:Digit|Numpad)([0-5])$/.exec(code);
  if (digit) {
    e.preventDefault();
    const i = Number(digit[1]);
    if (i === 0) {
      state.drumEnabled.fill(false);
      render();
    } else {
      phaseClick(drumEls[i - 1].ring);
    }
    return;
  }

  const m1 = phaseMelody1.indexOf(code);
  const m2 = phaseMelody2.indexOf(code);
  if (m1 !== -1) {
    e.preventDefault();
    phaseClick(noteEls.melody[m1].shape);
  } else if (m2 !== -1) {
    e.preventDefault();
    phaseClick(noteEls.bass[m2].shape);
  }
});
window.addEventListener("resize", () => {
  layout();
  render();
});
function animation(t) {
  if (state.playing && synthOutline) {
    const k = t / 180,
      amplitude = 12 + 4 * Math.sin(k);
    synthOutline.setAttribute("d", waveShape(6, 130, amplitude, k * 0.3));
  }
  requestAnimationFrame(animation);
}
requestAnimationFrame(animation);
