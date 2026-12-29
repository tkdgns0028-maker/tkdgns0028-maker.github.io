// 논문 목록. 새 논문은 맨 위에 한 줄 추가하면 됩니다.
// 연도 | 제목 | 저자 | 학술지 | 권(호), 쪽 | 비고(비우면 아래 JCR 표의 IF가 표시됨) | 링크 | 부임 전이면 before
// 저자 이름 뒤의 '(작은따옴표)는 현재 홈페이지 표기를 그대로 옮긴 것입니다.
const PUBLICATIONS_UPDATED = '2026/12/31'; // 논문을 추가하면 이 날짜도 바꿔 주세요.
const SD = 'https://www.sciencedirect.com/science/article/';
// 학술지별 IF와 JCR 순위. 해마다 6월에 새 JCR이 나오면 이 표만 고치면 모든 논문에 반영됩니다.
// 2026년 발표(2025 JIF), 2026/12/29 jcr.clarivate.com에서 확인. 순위는 JIF Percentile이 가장 높은 분야, Top %는 100 - JIF Percentile.
// Chemosphere와 Science of the Total Environment는 2025 JIF가 N/A라서 표기하지 않습니다.
const JCR_RELEASE = 2026;
const JCR = {
  'Desalination': 'IF 9.9, JCR Top 3% (4/132)', // Water Resources
  'Water Research': 'IF 12.8, JCR Top 1% (2/132)', // Water Resources
  'Journal of Membrane Science': 'IF 8.8, JCR Top 5% (5/96)', // Polymer Science
  'Journal of Cleaner Production': 'IF 10.7, JCR Top 7% (27/395)', // Environmental Sciences
  'Environmental Science & Technology': 'IF 12.2, JCR Top 5% (20/395)', // Environmental Sciences
  'Chemical Engineering Journal': 'IF 12.5, JCR Top 4% (4/88)', // Engineering, Environmental
  'NPJ Clean Water': 'IF 11.0, JCR Top 2% (3/132)', // Water Resources
  'Journal of the American Water Resources Association': 'IF 3.0, JCR Top 37% (96/261)', // Geosciences, Multidisciplinary
  'Journal of Water Process Engineering': 'IF 6.6, JCR Top 10% (13/132)', // Water Resources
  'Journal of Power Sources': 'IF 8.4, JCR Top 15% (7/44)', // Electrochemistry
  'Journal of Hazardous Materials': 'IF 10.6, JCR Top 7% (28/395)', // Environmental Sciences
  'GIScience & Remote Sensing': 'IF 6.8, JCR Top 8% (6/71)', // Geography, Physical
  'Advanced Science': 'IF 14.1, JCR Top 9% (24/251)' // Chemistry, Multidisciplinary
};
const PUBLICATIONS = String.raw`
2026|A trend-aware machine learning framework for robust prediction of MCDI performance under data instability|Soomin Kwon, Jiho Jeong, Sanghun Park'|Desalination|639, 120561||pii/S0011916426007174|
2026|The impact of nanoplastics (NPs) on the performance of membrane capacitive deionization (MCDI) systems|Boogyu Hwang, Soomin Kwon, Sanghun Park'|Desalination|637, 120488||pii/S0011916426006442|
2026|Characterization of algal organic matter released by shear during ultrafiltration and its effects on reverse osmosis membrane|Joohui Jin, Huisang Park, Yunju Park, Sanghun Park'|Desalination|637, 120473||pii/S0011916426006296|
2026|A Physically Interpretable Transfer Learning Framework for Improved Generalization of Data-driven Groundwater Level Prediction|Jiho Jeong, Hyeongmok Lee, Subi Lee, Sinda Mbarki, Jimyung Kim, Sunghwan Moon, Eunkyo Seo, Sanghun Park', Jina Jeong'|Water Research|304, 126321||pii/S0043135426010006|
2025|Optimizing membrane cleaning strategy of industrial reverse osmosis process using long sequence time-series forecasting|Jaegyu Shim, Seunghyeon Lee, Sanghun Park, Jeongwoo Moon, Chulmin Lee, Kyung Hwa Cho'|Desalination|614, 119193||pii/S0011916425006691|
2025|Multi-modal learning-based algae phyla identification using image and particle modalities|Do Hyuck Kwon, Min Jun Lee, Heewon Jeong, Sanghun Park', Kyung Hwa Cho'|Water Research|275, 123172||pii/S0043135425000867|
2024|Enhancing energy and nitrogen removal efficiency through automatic split injection and innovative aeration device: A study of low C/N ratio environments|Byeongwook Choi, Tae-In Kim, Hoo Hugo Kim, Chang-Min Kim, Sanghun Park', Sungjong Lee'|Water Research|266, 122389||pii/S0043135424012880|
2024|Decoupling ion concentrations from effluent conductivity profiles in capacitive and battery electrode deionizations using an artificial intelligence model|Hoo Hugo Kim, Byeongwook Choi, Zahid Ullah, Nahyeon Jeong, Kyung Hwa Cho, Sanghun Park, Sang-Soo Baek', Moon Son'|Water Research|262, 122092||pii/S0043135424009928|
2024|Prediction of hydroxyl radical exposure during ozonation using different machine learning methods with ozone decay kinetic parameters|Dongwon Cha', Sanghun Park', Min Sik Kim, Jaesang Lee, Yunho Lee, Kyung Hwa Cho, Changha Lee|Water Research|261, 122067||pii/S0043135424009679|
2024|Optimization of a redox flow battery desalination system: Experiment and modeling|Sukyoung Kim, Namhyeok Kim, Youngsik Kim, Sanghun Park', Kyung Hwa Cho'|Journal of Water Process Engineering|64, 105597||pii/S2214714424008298|
2024|Continuous desalination and high-density energy storage: Na metal hybrid redox flow desalination battery|Namhyeok Kim, Chang-Min Kim, Sanghun Park, Jiyoung Park, Kyung Hwa Cho, Youngsik Kim|Chemical Engineering Journal|479, 147628||pii/S1385894723063593|
2023|Mechanism elucidation and scaling control in membrane distillation using 3D printed carbon nanotube spacer|Seongeom Jeong, Boram Gu, Sanghun Park, Kyunghwa Cho, Alicia Kyoungjin An, Sanghyun Jeong'|NPJ Clean Water|6(1), 80||https://www.nature.com/articles/s41545-023-00296-0|
2023|Influence of organic matter on seawater battery desalination performance|Sukyoung Kim, Jaegyu Shim, Moon Son, Sanghun Park', Kyung Hwa Cho'|Desalination|568, 117024||abs/pii/S0011916423006562|
2023|Deep learning with data preprocessing methods for water quality prediction in ultrafiltration|Jaegyu Shim, Seokmin Hong, Jiye Lee, Seungyong Lee, Young Mo Kim, Kangmin Chon, Sanghun Park', Kyung Hwa Cho'|Journal of Cleaner Production|428, 139217||abs/pii/S0959652623033759|
2023|Energy storage capability of seawater batteries for intermittent power generation systems: Conceptualization and modeling|Sanghun Park, Nakyung Yoon, Zahid Ullah, Bethwel Kipchirchir Tarus, Byeongwook Choi, Hoo Hugo Kim, Moon Son'|Journal of Power Sources|580, 233322||pii/S0378775323006985|
2023|Explainable deep learning model for membrane capacitive deionization operated under fouling conditions|Nakyung Yoon, Suin Lee, Sanghun Park, Moon Son, Kyung Hwa Cho|Desalination|561, 116676||pii/S0011916423003089|
2023|Comparison of tree-based model with deep learning model in predicting effluent pH and concentration by capacitive deionization|Zahid Ullah, Nakyung Yoon, Bethwel Kipchirchir Tarus, Sanghun Park', Moon Son'|Desalination|558, 116614||abs/pii/S0011916423002461|
2023|An open-source deep learning model for predicting effluent concentration in capacitive deionization|Moon Son, Nakyung Yoon, Sanghun Park, Ather Abbas, Kyung Hwa Cho'|Science of The Total Environment|856, 159158||pii/S004896972206257X|before
2023|Machine learning approaches to predict the photocatalytic performance of bismuth ferrite-based materials in the removal of malachite green|Zeeshan Haider Jaffari, Ather Abbas, Sze-Mun Lam, Sanghun Park, Kangmin Chon, Eun-Sik Kim, Kyung Hwa Cho'|Journal of Hazardous Materials|442, 130031||pii/S0304389422018258|before
2022|Drone-borne sensing of major and accessory pigments in algae using deep learning modeling|JongCheol Pyo, Seok Min Hong, Jiyi Jang, Sanghun Park, Jongkwan Park, Jae Hoon Noh, Kyung Hwa Cho'|GIScience & Remote Sensing|59(1), 310-332||https://www.tandfonline.com/doi/full/10.1080/15481603.2022.2027120|before
2022|Physically-assisted removal of organic fouling by osmotic backwashing coupled with chemical cleaning|Sanghun Park, Moon Son, Jaegyu Shim, Kwanho Jeong', Kyung Hwa Cho'|Journal of Cleaner Production|378, 134490||pii/S0959652622040628|before
2022|Automation of membrane capacitive deionization process using reinforcement learning|Nakyung Yoon, Sanghun Park, Moon Son', Kyung Hwa Cho'|Water Research|227, 119337||pii/S0043135422012829|before
2022|Deep reinforcement learning in an ultrafiltration system: Optimizing operating pressure and chemical cleaning conditions|Sanghun Park, Jaegyu Shim, Nakyung Yoon, Sungman Lee, Donggeun Kwak, Seungyong Lee, Young Mo Kim, Moon Son', Kyung Hwa Cho'|Chemosphere|308, 136364||pii/S0045653522028570|before
2022|Predicting the salt adsorption capacity of different capacitive deionization electrodes using random forest|Sanghun Park, Anne Therese Angeles, Moon Son, Jaegyu Shim, Kangmin Chon, Kyung Hwa Cho'|Desalination|537, 115826||pii/S0011916422002818|before
2022|Membrane capacitive deionization model including fouling indexes obtained via real-time fouling layer measurements|Nakyung Yoon, Sanghun Park, Jaegyu Shim, Jongbin Lee, Moon Son', Kyung Hwa Cho'|Desalination|536, 115852||pii/S0011916422003071|before
2022|Seawater battery desalination with sodium-intercalation cathode for hypersaline water treatment|Moon Son, Jaegyu Shim, Sanghun Park, Nakyung Yoon, Kwanho Jeong, Kyung Hwa Cho'|Desalination|531, 115713||pii/S0011916422001680|before
2022|Seawater battery desalination with a reverse osmosis membrane for simultaneous brine treatment and energy storage|Sanghun Park, Namhyeok Kim, Youngsik Kim, Moon Son', Kyung Hwa Cho'|Journal of Cleaner Production|333, 130188||pii/S0959652621043535|before
2021|Modeling and evaluating performance of full-scale reverse osmosis system in industrial water treatment plant|Kwanho Jeong, Moon Son, Nakyung Yoon, Sanghun Park, Jaegyu Shim, Jihye Kim, Jae-Lim Lim, Kyung Hwa Cho'|Desalination|518, 115289||pii/S001191642100360X|before
2021|Simultaneous energy storage and seawater desalination using rechargeable seawater battery: Feasibility and future directions|Moon Son, Sanghun Park, Namhyeok Kim, Anne Therese Angeles, Youngsik Kim', Kyung Hwa Cho'|Advanced Science|8(18), 2101289||https://advanced.onlinelibrary.wiley.com/doi/full/10.1002/advs.202101289|before
2021|Pharmaceutical removal at low energy consumption using membrane capacitive deionization|Moon Son, Kwanho Jeong, Nakyung Yoon, Jaegyu Shim, Sanghun Park, Jongkwan Park, Kyung Hwa Cho'|Chemosphere|276, 130133||pii/S0045653521006020|before
2021|Evaluating an on-line cleaning agent for mitigating organic fouling in a reverse osmosis membrane|Sanghun Park, Seok Min Hong, Jongkwan Park, Sunam You, Younggeun Lee, Eunggil Kim, Kyung Hwa Cho'|Chemosphere|275, 130033||pii/S0045653521005026|before
2021|Investigating the influence of catholyte salinity on seawater battery desalination|Sanghun Park, Mayzonee Ligaray, Youngsik Kim, Kangmin Chon, Moon Son', Kyung Hwa Cho'|Desalination|506, 115018||pii/S0011916421000898|before
2021|Deep learning model for simulating influence of natural organic matter in nanofiltration|Jaegyu Shim, Sanghun Park, Kyung Hwa Cho'|Water Research|197, 117070||pii/S0043135421002682|before
2021|3D printed honeycomb-shaped feed channel spacer for membrane fouling mitigation in nanofiltration|Sanghun Park, Young Dal Jeong, Jae Hwa Lee, Jihye Kim, Kwanho Jeong', Kyung Hwa Cho'|Journal of Membrane Science|620, 118665||pii/S0376738820312412|before
2021|Influence of natural organic matter on membrane capacitive deionization performance|Jaegyu Shim, Nakyung Yoon, Sanghun Park, Jongkwan Park, Moon Son, Kwanho Jeong', Kyung Hwa Cho'|Desalination|518, 115289||pii/S0045653520327144|before
2020|Prediction of oxidant exposures and micropollutant abatement during ozonation using a machine learning method|Dongwon Cha, Sanghun Park, Min Sik Kim, Taewan Kim, Seok Won Hong, Kyung Hwa Cho', Changha Lee'|Environmental Science & Technology|55(1), 709-718||https://pubs.acs.org/doi/full/10.1021/acs.est.0c05836|before
2020|Optimization of a nanofiltration and membrane capacitive deionization (NF-MCDI) hybrid system: Experimental and modeling studies|Kwanho Jeong, Nakyung Yoon, Sanghun Park, Moon Son, Jongryul Lee, Jongkwan Park, Kyung Hwa Cho'|Desalination|493, 114658||pii/S0011916420313369|before
2020|Energy projection of the seawater battery desalination system using the reverse osmosis system analysis model|Mayzonee Ligaray, NamHyeok Kim, Sanghun Park, Jeong-Sun Park, Jongkwan Park, Youngsik Kim, Kyung Hwa Cho'|Chemical Engineering Journal|395, 125082||pii/S1385894720310743|before
2020|Real-time monitoring the spatial distribution of organic fouling using fluorescence imaging technique|Sanghun Park, Suhan Kim, Jongkwan Park', Kyung Hwa Cho'|Journal of Membrane Science|597, 117778||pii/S0376738819326626|before
2019|Deep neural networks for modeling fouling growth and flux decline during NF/RO membrane filtration|Sanghun Park, Sang-Soo Baek, JongCheol Pyo, Yakov Pachepsky, Jongkwan Park', Kyung Hwa Cho'|Journal of Membrane Science|587, 117164||pii/S0376738819301814|before
2019|Arctic primary aerosol production strongly influenced by riverine organic matter|Jiyeon Park, Manuel Dall’Osto, Kihong Park, Jung-Hyun Kim, Jongkwan Park, Ki-Tae Park, Chung Yeon Hwang, Gwang Il Jang, Yeontae Gim, Sujin Kang, Sanghun Park, Yong Keun Jin, Seong Soo Yum, Rafel Simó, Young Jun Yoon'|Environmental Science & Technology|53(15), 8621-8630||https://pubs.acs.org/doi/full/10.1021/acs.est.9b03399|before
2019|Modeling of NF/RO membrane fouling and flux decline using real-time observations|Jongkwan Park, Kwanho Jeong, Sangsoo Baek, Sanghun Park, Mayzonee Ligaray, Tzyy Haur Chong, Kyung Hwa Cho'|Journal of Membrane Science|576, 66-77||pii/S0376738818323986|before
2019|Evaluating membrane fouling potentials of dissolved organic matter in brackish water|Sanghun Park, Taewoo Nam, Jeongyeop You, Eun-Sik Kim, Ilhwan Choi, Jongkwan Park', Kyung Hwa Cho'|Water Research|149, 65-73||pii/S0043135418308960|before
2018|Evaluation of fouling in nanofiltration for desalination using a resistance-in-series model and optical coherence tomography|Jongkwan Park, Sungyun Lee, Jeongyeop You, Sanghun Park, Yujin Ahn, Woonggyu Jung, Kyung Hwa Cho'|Science of the Total Environment|642, 349-355||pii/S0048969718321090|before
2018|Evaluating the effects of organic matter bioavailability on nanofiltration membrane using real-time monitoring|Sanghun Park, Jeongyeop You, Yujin Ahn, Woonggyu Jung, Jihye Kim, Sungyun Lee, Jongkwan Park', Kyung Hwa Cho'|Journal of Membrane Science|548, 519-525||pii/S0376738817319750|before
2017|Optimizing agricultural best management practices in a Lake Erie watershed|Jongcheol Pyo, Sang‐Soo Baek, Minjeong Kim, Sanghun Park, Hyuk Lee, Jin‐Sung Ra, Kyung Hwa Cho|Journal of the American Water Resources Association|53(6), 1281-1292||https://onlinelibrary.wiley.com/doi/full/10.1111/1752-1688.12571|before
2017|Investigating the influence of organic matter composition on biofilm volumes in reverse osmosis using optical coherence tomography|Sanghun Park, Taewoo Nam, Jongkwan Park, Soyeon Kim, Yujin Ahn, Sungyun Lee, Young Mi Kim, Woonggyu Jung, Kyung Hwa Cho'|Desalination|419, 125-132||pii/S0011916417303582|before
`.trim().split('\n').map(line => {
  const [year, title, authors, journal, vol, note, link, before] = line.split('|');
  return { year: +year, title, authors, journal, vol, note: note || JCR[journal] || '', url: link.startsWith('http') ? link : SD + link, before: before === 'before' };
});
