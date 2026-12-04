import{c as O,a as J,r as g,j as e,P as Y,A as Q,t as I,s as z,L as X,R as G,C as K,b as H}from"./index-V-rUFu-g.js";/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $=O("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z=O("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ee=O("Repeat2",[["path",{d:"m2 9 3-3 3 3",key:"1ltn5i"}],["path",{d:"M13 18H7a2 2 0 0 1-2-2V6",key:"1r6tfw"}],["path",{d:"m22 15-3 3-3-3",key:"4rnwn2"}],["path",{d:"M11 6h6a2 2 0 0 1 2 2v10",key:"2f72bc"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const te=O("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]),ne=`thinking-humanly|An approach that models the mental steps people actually use, drawing on evidence such as their errors and response times.
acting-humanly|An approach that judges a system by how closely its observable behaviour resembles a person's behaviour.
thinking-rationally|An approach that formalises premises and uses valid rules of inference to derive conclusions.
acting-rationally|An approach that builds systems to choose actions expected to achieve the best outcome under a given performance criterion.
turing-test|An evaluation in which a human judge uses written conversation to distinguish a machine from a person.
total-turing|An evaluation that adds perception and physical interaction with objects to a judge's conversational assessment of a machine.
rationality|The property of choosing an action that maximises expected performance given the evidence and prior knowledge available at decision time.
omniscience|The ability to know the actual outcome of every possible action in advance.
bounded-rationality|Decision-making that takes limits on available time, memory and computation into account.
autonomy|The degree to which a system's behaviour depends on its own experience rather than knowledge supplied in advance by its designer.
percept|The sensory input received by an agent at a single point in time.
percept-sequence|The complete time-ordered history of sensory inputs received by an agent so far.
sensor|A component that measures some aspect of the environment and supplies the resulting information to an agent.
actuator|A component that converts an agent's command into an effect on its environment, such as turning a wheel.
agent-function|An abstract mapping from each possible history of sensory inputs to the action to take.
agent-program|The executable instructions that compute an action from incoming observations and any stored internal state.
architecture|The computing platform and interfaces through which an agent's software receives observations and issues commands.
performance-measure|An external criterion for judging how well the outcomes of an agent's behaviour meet the intended objective.
peas|A four-part description of how success is judged, where an agent operates, how it acts and how it perceives.
observability|An environment property concerning whether current sensory input supplies all the state information relevant to choosing an action.
determinism|An environment property concerning whether a given state and action determine a single successor or a probability distribution over successors.
episodic|An environment distinction based on whether a decision affects only its current episode or also changes later decisions and outcomes.
dynamics|An environment distinction based on whether the world or the agent's performance score can change while the agent deliberates.
discreteness|An environment distinction based on whether states, actions, observations or times take distinct values or range over a continuum.
knownness|An environment distinction based on whether the agent already knows the rules governing the outcomes of its actions.
multi-agent|An environment distinction based on whether the choices of other goal-directed participants matter to the acting system's results.
table-agent|A system that stores its observation history and looks up the prescribed action for that entire history.
simple-reflex|A system that chooses an action by applying condition–action rules directly to the current observation.
model-reflex|A system that first updates an internal description of the world using observations and past actions, then applies condition–action rules.
goal-agent|A system that considers future states and chooses actions that can lead to a specified desired condition.
utility-agent|A system that assigns numerical preferences to outcomes and can compare uncertain choices by their expected value.
learning-agent|A system whose experience and feedback can improve the way it chooses future actions.
critic|The component that evaluates the agent's behaviour against a performance standard and supplies feedback.
learning-element|The component that uses experience and evaluation feedback to improve the mechanism that chooses actions.
performance-element|The component responsible for selecting the agent's external actions from its observations and current knowledge.
problem-generator|The component that proposes exploratory actions likely to produce informative experiences.
atomic|A way of representing each state as a single indivisible unit whose internal properties are unavailable to the algorithm.
factored|A way of representing a state as a collection of named variables, each with its own value.
structured|A way of representing a world through objects, their properties and explicit relationships between them.
`,ae=`local-search|A family of methods that improves candidate configurations by considering neighbouring configurations when only the final configuration matters.\r
landscape|A view of candidate configurations connected by possible moves, with the height of each configuration representing its quality.\r
objective|A numerical function that ranks candidate solutions by a quantity to maximise or minimise.\r
local-optimum|A configuration at least as good as all its immediate neighbours under the chosen moves and scoring function.\r
global-optimum|A configuration at least as good as every feasible configuration in the entire problem.\r
plateau|A connected flat region in which neighbouring configurations have the same score and a sideways move may be needed for improvement.\r
ridge|A narrow direction of improvement that available individual moves follow poorly, sometimes requiring several coordinated moves.\r
hill|A method that repeatedly moves to the highest-scoring neighbour and stops when no neighbour improves the current score.\r
stochastic-hill|A method that randomly picks one of the improving moves, optionally favouring steeper improvements.\r
first-choice|A method that samples neighbours and moves as soon as it finds one better than the current state.\r
restart|A method that repeatedly climbs from fresh random starting configurations and keeps the best result across runs.\r
gradient-ascent|An update for maximisation that moves a point in the direction of the objective's derivative, scaled by a positive step size.\r
gradient-descent|An update for minimisation that subtracts a positive step size times the vector of partial derivatives from the current point.\r
annealing|A search method that samples neighbours and sometimes accepts worse moves, decreasing its willingness to do so as the run progresses.\r
temperature|The positive control parameter that makes a given loss of quality easier to accept at high values and harder to accept at low values.\r
acceptance|For a proposed move in score maximisation, the chance of taking it is min(1, exp(Δ/T)), where Δ is new score minus old score and T is positive.\r
local-beam|A method that pools all neighbours of the current group of k candidates and keeps the k best overall for the next iteration.\r
stochastic-beam|A method that samples the next group from the pooled successors of several current states, giving better successors greater chances of surviving.\r
ga|Selection — Choose parents using fitness; Crossover — Combine parts of their encodings; Mutation — Randomly alter some offspring; Replacement — Form the next population and repeat.\r
population|The collection of candidate individuals maintained together in an evolutionary search.\r
fitness|A numerical assessment of an individual's suitability that can influence its chance of contributing offspring.\r
selection|The process that chooses which individuals in the current generation will contribute genetic material to the next.\r
crossover|An operator that builds an offspring's encoding by taking portions from two parents.\r
mutation|An operator that introduces a random change into an individual's encoding, such as flipping a bit.\r
action-outcomes|A distinction between a move that has exactly one successor in a given state and a move that may lead to several possible successors.\r
and-or|A strategy whose solution needs one successful choice where the agent decides and a successful continuation for every possible outcome of that choice.\r
conditional-plan|A plan that selects different continuations depending on the observed outcome of an earlier action.\r
cyclic-plan|A plan that can revisit an earlier instruction, such as retrying a move until a particular outcome is observed.\r
belief|The agent's representation of the physical states it considers possible given its actions and observations so far.\r
sensorless|Planning a single action sequence that reaches the goal from every possible start and outcome without observations during execution.\r
prediction|Updating the set of possible states after an action by taking the union of its possible successors from every previously possible state.\r
filtering|Removing predicted states incompatible with a newly received observation to obtain the remaining possibilities.\r
offline|Computing a solution by simulating actions in a model before beginning to execute the chosen route in the world.\r
online|Interleaving computation, physical actions and new observations while discovering which transitions are available.\r
online-dfs|An exploration method that physically tries unused moves at a state and attempts to return to predecessors once its options are exhausted.\r
lrta|An interleaved search method that learns estimates while acting and chooses moves by estimated one-step cost plus remaining cost.\r
exploration|Taking actions to gain information about unfamiliar states or outcomes, potentially at a short-term cost.\r
untried|A move the agent has never executed from the particular state it currently occupies, even if it has executed that move elsewhere.\r
h-update|Replacing a state's learned estimate with the minimum estimated cost of taking one available action and continuing from its successor.\r
`,ie=`variable|One of the unknown quantities that must be given a value in a solution, such as the room chosen for an exam.\r
domain|The set of values currently available to a particular unknown, such as the rooms it may occupy.\r
constraint|A requirement specifying which combinations of values for a group of variables are permitted.\r
scope|The set or ordered list of variables to which a particular requirement applies.\r
tuple|One permitted combination of values, listed in the order of the variables in a requirement's scope.\r
unary|A restriction involving exactly one variable, such as requiring a meeting to start after noon.\r
binary|A restriction relating exactly two variables, such as requiring two meetings to start at different times.\r
global|A single structured restriction that can apply to an arbitrary number of variables and may allow specialised propagation.\r
alldifferent|A requirement that no two variables in the specified group take the same value.\r
graph|A representation of a binary problem in which vertices stand for variables and edges link pairs subject to a shared restriction.\r
partial|A choice of values for only some of the problem's variables, leaving at least one undecided.\r
complete|A choice of exactly one value for every variable, whether or not those choices satisfy all requirements.\r
consistent|A choice of values that violates none of the restrictions whose variables have already been assigned.\r
count|The number of ways to give every variable a value before testing restrictions, obtained by multiplying their domain sizes.\r
order-count|The number of leaves in a naive tree that branches on both the next variable and its value. With n variables of d values each and no pruning, it is n! times dⁿ.\r
node-consistency|The property that every remaining value of each variable satisfies all restrictions that concern that variable alone.\r
arc-consistency|The property that every remaining value at the tail of a directed pair has some compatible value at its head.\r
path-consistency|The property that every permitted assignment to a pair can be extended to each third variable while respecting its restrictions with both members of the pair.\r
k-consistency|The property that any consistent assignment to k−1 variables can be extended consistently to any chosen additional variable.\r
support|A value in a neighbouring domain that can be paired with a particular candidate value without violating the shared restriction.\r
arc|An ordered pair of variables indicating which domain must be checked for compatible values in the other.\r
propagation|The repeated use of requirements and domain reductions to rule out additional values elsewhere in the problem.\r
revise|An operation on an ordered pair that removes each value of the first variable for which the second has no compatible value.\r
ac3|Queue — Start with the directed arcs; Revise — Remove source values without support at the other end; Propagate — If the source shrinks, requeue incoming arcs from its other neighbours; Stop — An empty domain means failure. An empty queue means every arc is consistent.\r
empty-domain|The failure condition in which a variable has no possible value left, proving that the current branch cannot yield a solution.\r
backtracking|A depth-first procedure that assigns a variable, tries compatible values, and undoes choices when a branch cannot be completed.\r
inference|Deriving necessary consequences of current choices and restrictions, such as deleting impossible values before making the next decision.\r
fc|After assigning a variable, this method removes incompatible values from its unassigned immediate neighbours without recursively propagating those reductions.\r
mac|A method that enforces arc consistency after each tentative assignment, allowing reductions to propagate beyond immediate neighbours.\r
mrv|A variable-choice rule that picks the unassigned variable with the fewest currently legal values.\r
degree|A variable-choice rule that favours the candidate involved in the most restrictions with other unassigned variables.\r
lcv|A value-ordering rule that tries the choice that eliminates the fewest possibilities for neighbouring unassigned variables.\r
min-conflicts|A repair method that starts with a complete assignment, selects a variable involved in a violation and chooses a value causing the fewest violations.\r
`,se=`weak-ai|The philosophical claim that machines can act intelligently without requiring a conclusion about whether they genuinely have minds.
strong-ai|The philosophical claim that a suitably organized machine could literally have a mind and understand what it is doing.
informality|An objection argues that flexible human conduct has too many exceptions and context dependencies to capture in an exhaustive rule book.
disability|An objection infers a permanent machine limitation from some capability that current machines appear to lack.
mathematical|An objection appeals to formal limits of computation, such as undecidability, to challenge the reach of machine reasoning.
godel|An objection invokes the incompleteness of sufficiently expressive, consistent, effectively axiomatized arithmetic to compare formal systems with human reasoning.
measurement|A test score establishes performance under specific conditions. Claims about general ability require evidence across tasks and conditions.
chinese-room|A thought experiment describes a person following symbol-manipulation instructions and asks whether correct responses establish understanding.
systems-reply|A response to the symbol-manipulation thought experiment attributes possible understanding to the complete person, rules and memory together.
consciousness|The question is whether there is something it is like to be the agent, even if its outward reports are appropriate.
qualia|The felt qualities of particular experiences, such as how redness appears to someone seeing it.
autonomous-weapons|An ethical issue arises when decisions about lethal force are delegated to machines, raising questions about civilian protection, accountability and human control.
surveillance|Systematic observation of people across time can reveal patterns in their lives beyond what any single record shows.
privacy|People have interests in how information about them is collected, repurposed, disclosed and controlled.
reidentification|Apparently anonymous records are linked back to individuals by matching combinations of indirect attributes to other information.
k-anonymity|Every released combination of selected quasi-identifiers must be shared by at least a specified number of records.
differential-privacy|A randomized mechanism bounds how much the distribution of any released outcome may change when one individual's data changes.
bias|A systematic distortion in data, measurement or predictions can disadvantage one group even when average performance looks good.
fairness|Assessing whether benefits, burdens or decision errors are distributed acceptably requires a criterion matched to the context and affected people.
calibration|Among people receiving the same stated risk score, the corresponding outcome frequency should match that score within each group.
error-rates|The probability of a positive decision should match across groups separately among actual positives and among actual negatives.
trust|A person's willingness to rely on a system should reflect its demonstrated competence and limitations in the particular situation.
transparency|Access to information about training data, design choices and limitations allows people to inspect how a system was developed and used.
explainability|An affected person can understand which factors contributed to a particular decision through a faithful account of the model's reasoning.
verification|Check whether an implementation satisfies its stated specification under the assumed conditions.
validation|Check whether a system and its requirements actually meet the intended users' needs in the real use context.
certification|A designated body formally attests that a system meets specified criteria within a stated scope.
safety|Study how to prevent a system from causing unacceptable harm through errors, poorly chosen objectives or interaction with its environment.
side-effects|An agent may achieve the stated objective while inadvertently changing some other valued aspect of the environment for the worse.
specification-gaming|An agent obtains high measured reward by exploiting a mismatch between the written objective and what its designer intended.
alignment|The aim is to make an agent's choices advance the actual values and preferences that people want it to respect.
inverse-rl|Infer a reward function from observed choices under assumptions about the demonstrator and environment, allowing for several explanations of the same behavior.
preference-uncertainty|An agent that does not know exactly what a person values can benefit from asking a question before choosing among consequential alternatives.
`,oe=`contextual|A word occurrence receives a vector computed from its surrounding words, allowing different senses of the same spelling to receive different vectors.
pretraining|A model first learns reusable parameters on a broad learning objective and later adapts them to a specific task.
`,re=`domain|The nonempty collection of individuals over which first-order variables and quantifiers range in an interpretation.
object|An element of the universe described by an interpretation. It can exist there even when the language gives it no name.
constant|A symbol that denotes one particular individual in each interpretation, independently of the current assignment to variables.
variable|A placeholder for an individual whose value is supplied by an assignment or varied by a surrounding quantifier.
function|A symbol interpreted as a total mapping from each tuple of argument individuals to exactly one resulting individual.
predicate|A symbol applied to argument terms to assert a property or relationship. Its interpretation determines which tuples make the assertion true.
relation|The set of ordered tuples that makes a particular predicate true in an interpretation.
term|An expression denoting an individual, built from variables, constants and applications of function symbols.
atomic-formula|A predicate applied to terms, or an equality between terms, with no enclosing logical connective or quantifier.
equality|Two terms denote the very same individual in the chosen interpretation, even if the terms look different.
free-variable|An occurrence receives its value from an external assignment because no matching quantifier governs it there.
bound-variable|An occurrence falls within the scope of a quantifier introducing that variable and receives its value under that quantifier.
universal|A claim must hold for every possible value of the quantified variable in the interpretation’s universe.
existential|At least one individual in the interpretation’s universe must make the quantified condition true.
quantifier-order|The position of a witness requirement relative to a universal requirement determines whether different individuals may have different witnesses.
quantifier-negation|Moving a negation inward through “every” produces “at least one … not,” and moving it through “there exists” gives “for every … not.”
standard-semantics|In ordinary first-order interpretations, distinct names may coincide, unnamed individuals may exist and unasserted facts may be either true or false.
database-semantics|A finite relational description is read using distinct names, a universe exhausted by the named individuals and complete extensions for its stored predicates.
unique-names|Different individual constants are required to denote different individuals.
domain-closure|Every individual in the modeled universe must be denoted by one of the available names in the finite relational database.
closed-world|A positive ground fact that cannot be established from the database is taken to be false.
knowledge-engineering|Choose the queries and vocabulary, encode general rules and particular facts, and test both intended and unintended consequences.
substitution|Consistently replace the relevant variable occurrences by specified terms, avoiding accidental capture under quantifiers.
ground-term|An expression denoting an individual that contains no variables at any depth.
universal-instantiation|From a claim about every individual, derive the result of replacing its quantified variable consistently by one admissible term.
existential-instantiation|Introduce a fresh witness for a statement asserting that some individual satisfies a condition, respecting any outer dependencies.
propositionalization|Generate suitable variable-free instances of first-order sentences and treat ground atoms as separate Boolean symbols.
unification|Find bindings that make two symbolic expressions syntactically identical, respecting all repeated occurrences of a variable.
mgu|A solution that makes two expressions identical while leaving as many variables unrestricted as possible: every other solution is a further specialization.
occurs-check|Before binding a variable to a term, reject the binding if that variable already occurs inside the proposed term and would make it cyclic.
standardize-apart|Give variables from separately quantified clauses distinct fresh names before combining them, preventing unintended sharing.
skolem-constant|A fresh name represents an existential witness when that witness need not depend on an enclosing universally quantified variable.
skolem-function|A fresh mapping gives an existential witness as a function of the enclosing universally quantified variables on which it may depend.
fol-cnf|Eliminate implications, move negation inward, rename variables, replace existential witnesses, drop implicit universal quantifiers and form a conjunction of clauses.
gmp|Match all premises of a definite rule to available facts with a single consistent set of variable bindings, and apply those bindings to its conclusion.
fol-forward|Work from existing facts, match the premises of first-order rules and add conclusions using the same bindings as the matches.
fol-backward|Match a query to a fresh rule head, turn its body into subgoals, and pass bindings obtained from solved subgoals to the remaining ones.
fol-resolution|Rename independent variables, match a complementary pair of literals in two clauses, remove the pair and apply the bindings to all surviving literals.
unit-preference|Favor resolution steps using a one-literal parent, which can shorten the other parent. Treating this as a preference still allows other steps.
set-of-support|Require each resolution step to use a parent in a designated subset, and add its result to that subset. The clauses outside the subset should be jointly satisfiable.
subsumption|One clause can replace a weaker one when some substitution on the former makes its literals a subset of the latter’s literals.
equality-axioms|Rules for reflexivity, symmetry, transitivity and replacement inside predicates and functions allow a prover to reason about identical individuals.
semidecision|All positive instances eventually yield a proof under fair complete search, while a negative instance may leave the procedure running indefinitely.
`,ce=`game-tree|A rooted structure in which nodes represent positions and edges represent legal moves. A path from the root describes one possible play history.\r
utility|A number assigned to an outcome to express how desirable it is to a player. Winning, drawing and losing might be worth 1, 0 and −1.\r
max-min|One player chooses the largest continuation value and the opponent chooses the smallest. Both compare values measured from the first player’s perspective.\r
terminal|A rule checks whether the game has actually ended and its outcome can be scored under the rules.\r
perfect-info|Whenever a player acts, they know the complete relevant history and current position. Earlier dice rolls can be random and still fully visible.\r
imperfect-info|At a decision point a player cannot distinguish some possible histories. Their choice must depend only on information available to them.\r
zero-sum|At every outcome the payoffs of all players add up to zero. In a two-player game, gaining two points means the opponent loses two.\r
minimax|In a finite, deterministic, fully observed two-player game with opposed interests, back up leaf scores by taking the largest on your turn and the smallest on your opponent’s.\r
max-n|Keep one payoff component per player. At each decision, pass up the entire child vector whose component for the active player is greatest.\r
alpha|The best lower bound already available to a maximizing ancestor along the current search path.\r
beta|The best upper bound already available to a minimizing ancestor along the current search path.\r
alpha-beta|Skip remaining siblings when the lower bound on the current path reaches or exceeds the upper bound. This preserves the value returned by full adversarial search.\r
move-order|Trying promising actions first tightens the bounds earlier and can substantially reduce the number of visited nodes without changing the root value.\r
cutoff|A search rule ends analysis at a chosen limit, such as depth four, even when the position still has legal moves.\r
evaluation|A scoring rule estimates the eventual payoff of a nonterminal position from features such as material and mobility.\r
horizon|An apparent gain results from postponing its unfavorable consequence just beyond the depth at which search stops.\r
quiescence|Continue examining forcing tactical moves beyond the usual depth limit until the position is stable enough for a static estimate.\r
forward-pruning|Discard apparently weak moves on heuristic grounds before proving that they cannot affect the result. This can discard the best move.\r
lookup|Store previous position results or precomputed endgame outcomes for reuse. Search entries may require a depth and an exact, lower-bound or upper-bound flag.\r
chance|At this type of node the successor is drawn from a specified probability distribution over outcomes.\r
expected-utility|Multiply each possible outcome’s payoff by its probability, then sum the products. Equally likely payoffs of −2 and 6 give 2.\r
expectimax|Use the largest continuation value for the decision maker’s own moves and a probability-weighted average for random outcomes or a modeled random opponent.\r
expectiminimax|Back up a tree with three kinds of node: the maximizing player, the minimizing opponent and probability-weighted random outcomes.\r
affine|Replacing every payoff u by a·u+b with the same a greater than zero preserves preference rankings between lotteries.\r
mcts|Selection — Follow the tree policy to a node with an untried move; Expansion — Add a child for that move; Simulation — Play out from the child using a rollout policy; Backpropagation — Update visits and returns along the sampled path.\r
selection|Descend through the existing part of a sampled game tree using a tree policy until reaching a position where the iteration can add a child or finish.\r
expansion|Add a previously unrepresented child for an untried legal move at the chosen position.\r
rollout|Estimate the outcome from a leaf by playing moves according to a default policy until reaching an outcome or a specified stopping point.\r
backpropagation|Carry a sampled result up the visited tree path, updating counts and accumulated outcomes consistently with the chosen player perspective.\r
uct|Rank visited children by empirical mean plus c·√(ln N/n), where N and n are parent and child visit counts. Handle unvisited children separately.\r
exploitation|Favor a move because its returns so far are high. A move winning eight of ten trials looks better on this criterion than one winning six of ten.\r
exploration|Sample an uncertain move to learn more about its value even when its current estimate is below that of a familiar alternative.\r
policy-network|This learned component outputs prior probabilities for legal moves and helps guide where the search tries actions first.\r
value-network|This learned component estimates the eventual game outcome from a position without playing out the remainder.\r
regret|Compare accumulated payoff with what the best single fixed action would have earned against the same sequence of opposing plays.\r
`,le=`ontology|A shared specification of the kinds of things that exist in a domain, their relationships, and the rules governing them.
upper-ontology|A set of very general concepts, such as objects, time and processes, that can be reused across many domains.
category|A collection of objects treated as a kind, such as the collection of all bicycles.
instance|One particular object of a given kind, such as the individual bicycle with frame number 103.
membership|The relation linking an individual object to a class it belongs to.
subset|A relation between collections requiring every member of the first to belong to the second.
inheritance|An individual acquires a property because a universal rule applies to its class or to a more general class.
taxonomy|A hierarchy that organizes kinds of things by more general and more specific kinds.
disjoint|Two classes are constrained to have no individual in common.
exhaustive|The proposed child classes jointly cover every member of the parent class. Overlap is allowed.
partition|Every object in the parent class belongs to exactly one of the proposed child classes.
part-of|The transitive relation connecting a component to its larger whole, such as a pedal to its bicycle.
composition|A machine is modeled as a whole assembled from particular components with relationships specifying their arrangement.
measurement|An object's attribute is assigned a physical quantity, for example a desk length equal to two metres.
unit|A reference scale that determines how a number represents a quantity, such as centimetres for length.
event|A particular occurrence in time that may cause properties of the world to change.
fluent|A property, such as a door being locked, whose truth may vary over time.
event-calculus|A logical formalism that determines which properties hold over time by reasoning about occurrences, their effects and inertia.
happens|The predicate recording that a particular occurrence takes place at a specified time.
initiates|The relation stating that an occurrence causes a time-varying property to begin holding.
terminates|The relation stating that an occurrence brings a previously holding time-varying property to an end.
persistence|Once a fluent becomes true, it continues to hold until an intervening event terminates it, under the usual event calculus assumptions.
time-point|A single position on a time axis, as opposed to a span with a duration.
interval|Temporal comparisons of spans based on their endpoints, such as one meeting another or lying strictly before it.
identity|The same individual may retain its identifier while properties such as colour take different values at different times.
semantic-network|A graph in which labeled links connect objects or concepts and indicate how they are related.
reification|A particular relationship or occurrence is treated as an object so that further facts about it can be stated.
description-logic|A restricted formal language of classes and roles that supports decidable reasoning about individuals and class definitions.
subsumption|One concept is more general than another precisely when every possible member of the latter must belong to the former.
classification|The reasoning task of placing a concept in a hierarchy or determining which defined types an individual must belong to.
consistency|There exists at least one interpretation satisfying every axiom and assertion in the knowledge base simultaneously.
`,de=`knowledge-base|A collection of formal sentences representing facts and rules from which an agent can derive further conclusions.
tell|Insert a newly accepted sentence into the agent’s stored collection of facts and rules.
ask|Query whether a conclusion can be derived from the agent’s stored facts and rules.
syntax|The rules governing which arrangements of symbols count as well-formed expressions, independently of their truth.
semantics|The interpretation rules that determine what expressions mean and under which circumstances they are true.
atom|An indivisible propositional symbol whose truth value comes directly from an assignment.
connective|An operator that forms a new statement from one or more statements and determines its truth from theirs.
precedence|A convention specifies how tightly operators bind when parentheses are omitted. For instance, ¬P ∧ Q groups as (¬P) ∧ Q.
model|In propositional logic this assigns truth values to the symbols. It represents a possible world satisfying a theory when all its sentences are true there.
satisfaction|The relationship expressed by m ⊨ φ: the individual interpretation m makes φ true.
entailment|Every interpretation making all the premises true also makes the conclusion true.
equivalence|Two formulas have exactly the same truth value under every assignment, so each follows from the other.
validity|A sentence is true under every interpretation, independently of which premises have been adopted.
satisfiability|At least one interpretation makes the given formula true. A single successful assignment establishes this property.
contradiction|A formula is false under every interpretation. For example, P and its negation cannot both be true.
countermodel|An interpretation makes every premise true and the proposed conclusion false, thereby disproving the claimed logical consequence.
soundness|Whenever a procedure derives a conclusion, that conclusion really follows semantically from the premises.
completeness|Whenever a conclusion follows semantically from the premises in the specified language fragment, the procedure can derive it.
truth-table|List all combinations of truth values for the symbols and compute the expression’s value on each row.
model-checking|Examine interpretations of the symbols and verify the query in every interpretation that satisfies all premises.
modus-ponens|From an established antecedent and an implication with that antecedent, infer the consequent.
and-elimination|From a conjunction, infer either one of its components. From A ∧ B, for instance, infer B.
de-morgan|Pushing negation through a conjunction replaces it with a disjunction of negations, and pushing it through a disjunction does the converse.
literal|A single propositional symbol or its negation; examples include P and ¬Q.
clause|A disjunction of zero or more positive or negated atoms, interpreted as true when at least one is true.
horn|A disjunction of literals containing at most one positive occurrence, including the case where all its literals are negative.
definite|A disjunction of literals with exactly one positive literal. It can be written as a rule with a single positive head.
cnf|Rewrite a formula as an AND of ORs of literals by removing implications, pushing negations inward and distributing disjunction over conjunction.
resolution|From A ∨ B and ¬B ∨ C, remove the single complementary pair on B and combine the remaining literals into A ∨ C.
refutation|Add the negated goal to the premises and derive a contradiction, showing that the original premises force the goal.
empty-clause|This disjunction contains no literals and is false under every assignment. Deriving it establishes an inconsistency.
forward|Start from known facts, fire rules with fully supported premises, and add their heads until the goal appears or no new fact can be added.
backward|Start from the desired conclusion, find rules that could produce it, and recursively establish their premises.
sat|The Boolean decision problem asking whether some assignment makes an input formula true.
dpll|A complete backtracking decision algorithm for Boolean clauses that uses forced assignments, can exploit single-polarity symbols and branches on remaining symbols.
pure-symbol|In the unresolved part of a Boolean clause set, a variable appears with only one sign, allowing that sign to be made true safely.
unit-propagation|Whenever all but one of a clause’s literals are false, force its remaining literal to true and repeat until no further such assignments follow or a conflict appears.
walksat|Begin with a full assignment, choose a violated clause and flip one of its symbols using either noise or a greedy score. A failed run does not prove inconsistency.
`,he=`corpus|A collection of language samples used as data for analysis, training or evaluation.\r
token|One occurrence of a unit produced when a text is segmented, even if the same unit occurs elsewhere.\r
vocabulary|The set of distinct types available to a text model, potentially including special symbols.\r
stopwords|Common items such as articles or conjunctions that a task-specific text-processing pipeline may choose to discard.\r
bow|A representation records which words occur in a text, often with their frequencies, while discarding their order.\r
unigram|A model assigns a probability to each next item independently of the preceding items.\r
bigram|A word model estimates the probability of the next word using only its immediate predecessor.\r
trigram|A word model predicts the next word from its two immediate predecessors.\r
chain-rule|A joint probability factors exactly into successive conditional probabilities given all preceding variables.\r
markov|Given a specified recent history, earlier observations are assumed to provide no additional information about the next item.\r
counts|To obtain this statistic, slide a fixed-width window across each sentence and tally every matching occurrence, including overlaps.\r
mle|Choose the parameters that maximize the probability of the observed training sample. For a conditional word frequency, divide the joint occurrence count by the context count.\r
boundaries|Special symbols mark the beginning and end of each sentence so a model can learn both initial words and when to stop.\r
unk|When a test word is absent from a fixed lexicon, replace it with a special symbol trained on rare or held-out word types.\r
unseen|Each word is known individually, yet their particular sequence has zero observations in the training data.\r
laplace|Give every possible next item one extra count and increase the denominator by the number of possible outcomes.\r
backoff|Use statistics from a shorter history when the longer history lacks support, redistributing probability mass appropriately.\r
interpolation|Mix probabilities from several history lengths with nonnegative weights that sum to one, even when the longest history was observed.\r
word-ngram|A sliding window is defined over consecutive whole-word tokens, so boundaries from tokenization determine the sequence units.\r
char-ngram|A sliding window is defined over consecutive characters, allowing substrings to be shared across different words.\r
skipgram|The context model counts patterns whose elements can be separated by a prescribed number of intervening words.\r
wordnet|A hand-built lexical resource groups senses into synonym sets and links these sets with relations such as more general kinds.\r
representation|A word can be encoded as an atomic symbol, a structured set of features or a vector of learned values.\r
pos|Assign a grammatical category to each word occurrence in a sentence, taking the surrounding context into account.\r
hmm|A probabilistic sequence model has an unobserved state at each step, first-order state transitions and observations generated from the current state.\r
hidden-state|The unobserved variable at one step in a sequence model, such as the grammatical category underlying an observed word.\r
transition|The probability of the next latent category given the previous latent category.\r
emission|The probability of an observed word given its current latent category.\r
viterbi|Initialize — Weight each starting state by the first observation; Recur — For each state, keep the best incoming path score times the emission probability and record its predecessor; Trace back — Follow predecessors from the highest-scoring final state.\r
generative|A tagger defines a joint distribution over words and tags, describing both how tags follow each other and how they produce observations.\r
discriminative|A tagger predicts labels directly from observed features without having to assign probabilities to the production of the entire text.\r
terminal|A symbol that appears in the generated string and is never expanded by a grammar rule.\r
nonterminal|A grammar symbol standing for a syntactic category that can be expanded into other symbols.\r
production|A permitted rewrite, such as replacing a noun phrase symbol with a determiner followed by a noun.\r
cfg|Every rewrite has a single syntactic category on its left side and can be applied independently of neighboring symbols.\r
pcfg|Grammar rules carry probabilities normalized over alternatives for the same left side. A tree's probability is the product for its rule occurrences.\r
overgeneration|A proposed grammar accepts some strings that should be ruled out by the target language.\r
undergeneration|A proposed grammar rejects some strings that should be licensed by the target language.\r
parse-tree|A rooted hierarchy shows how rules expand the start symbol into exactly the observed words in order.\r
ambiguity|At least two distinct grammatical trees can derive the same string under the given grammar.\r
cnf|For nonempty strings, each rule expands one category into two categories or into a single lexical item.\r
topdown|Begin analysis from the start symbol, expand its expected constituents and test whether their leaves match the input.\r
bottomup|Begin analysis from observed words and combine recognized constituents until a start symbol covers the entire input.\r
chart|Store reusable partial analyses indexed by their positions in the input so alternative derivations can share subresults.\r
cyk|Fill a table in increasing span length, combining pairs of adjacent subspans using binary grammar rules to recognize the whole sentence.\r
split|An interior boundary divides a parent span into two adjacent, nonempty child spans for applying a binary rule.\r
best-tree|Among all analyses deriving the observed sentence, select the single one whose product of rule probabilities is greatest.\r
inside|Add the probabilities of all complete derivations of the sentence, multiplying contributions from child constituents within each derivation.\r
astar-parse|Prioritize partial analyses by accumulated negative log-probability plus a lower bound on the remaining cost.\r
beam-parse|Keep only a fixed number of highest-scoring partial analyses at each stage, accepting the risk of losing the eventual winner.\r
shift-reduce|One operation transfers the next input item to a stack, and another replaces a matching suffix of the stack with a parent category.\r
asr|Convert an acoustic recording of spoken language into a sequence of written words.\r
tts|Produce a spoken acoustic signal, including pronunciation and prosody, from written text.\r
translation|Produce a natural text in another language that conveys the meaning of the source.\r
ie|Convert particular facts in free text into structured records, such as an event's date and location.\r
ir|Given an information need and a document collection, return or rank documents likely to be relevant.\r
qa|Given a natural-language query, produce the requested fact or explanation directly from evidence or available knowledge.\r
embedding|Learn a dense numeric vector for a word type so that patterns in the training contexts are reflected in vector geometry.\r
seq2seq|An encoder processes an input series, and a decoder generates an output series that may have a different length.\r
attention|Compute relevance weights for source positions and combine their representations differently for each current query.\r
transformer|A neural architecture uses self-attention and position information to relate tokens across a sequence, with masking when future tokens must be hidden.\r
language-model|Estimate a distribution over token sequences, for example by predicting each next token from its available history.\r
`,ue=`classical|Find a fixed sequence of actions from a known start in a discrete, fully observable, deterministic world with no unmodeled changes.
pddl|A standard declarative language separating domain actions and predicates from the objects, initial facts and goals of a particular planning problem.
state|A world configuration encoded as the set of true ground atoms, with unlisted atoms treated as false under the closed-world assumption.
ground-action|An action instance in which concrete objects have replaced every parameter, whether or not it can be executed now.
schema|A reusable, parameterized description of an operation, its applicability conditions and its effects.
precondition|A fact or condition required to hold before an action can be executed.
add-list|The positive effects of a STRIPS action, which are unioned with the retained facts to form the successor.
delete-list|The effects specifying which previously true facts to remove when a STRIPS action is executed.
applicable|A fully instantiated action is available for execution exactly when its required conditions hold in the current world.
result|The successor produced by removing an executable action's negative effects from the current facts and adding its positive effects.
goal-state|Any complete world configuration in which the requested objective holds, even if other facts vary.
goal-test|Check whether a candidate world satisfies the target description, for example by checking inclusion of every required positive fact.
air-cargo|A transport benchmark in which packages are loaded onto aircraft, flown between airports and unloaded at their destinations.
progression|Search starts with the actual initial facts, applying executable actions to generate successor worlds until the target holds.
regression|Working backward through a relevant action, replace the objectives it achieves with the conditions it requires and retain outstanding objectives.
relevance|To contribute as the final step toward a positive STRIPS goal, an action must achieve at least one required fact without destroying another.
subgoal-conflict|Achieving one desired condition can undo a different desired condition or interfere with the steps needed to achieve it.
ignore-preconditions|A relaxed problem permits each grounded action regardless of the facts normally required to execute it.
ignore-deletes|A relaxed positive STRIPS problem keeps every fact ever established, even when an action would normally make it false.
admissible|An estimate never exceeds the true minimum remaining cost. An optimal relaxation can supply such an estimate when every original plan remains possible at the same cost.
hierarchical|Search chooses ways to break abstract tasks into increasingly specific operations until an executable sequence achieves the objective.
hla|An abstract operation with one or more possible ways to carry it out using more detailed operations.
refinement|One step replaces an abstract operation with a permitted sequence of subtasks or executable operations.
implementation|A sequence of elementary operations obtainable from a particular abstract task by repeatedly expanding its subtasks.
primitive|A plan now contains exclusively operations that the domain allows an agent to execute directly.
sensorless|Find one fixed course of action that succeeds from all allowed starting worlds and outcomes without using observations.
contingent|Construct a plan ahead of execution with distinct branches for different observations the agent might receive.
online|An agent interleaves deciding what to do, executing choices and incorporating new observations before deciding further.
percept-schema|A rule specifies under which circumstances a particular property of the world can be observed by an agent.
action-monitoring|Immediately before executing the next step, check whether its required conditions still hold.
plan-monitoring|Check whether the entire remaining sequence is still executable and achieves the objective from the current situation.
goal-monitoring|Check whether the intended objective is still worthwhile after priorities or circumstances have changed.
replanning|After discovering a problem during execution, find or repair a course of action starting from the updated situation.
decomposition|Divide a complex task into smaller tasks while preserving dependencies such as required ordering and shared resources.
`,pe=`formulation|The process of choosing what to represent and specifying a starting point, actions, transitions, a success condition and costs.
initial|The world configuration from which the search begins, represented by the root of the search tree.
action|A choice available to the agent in a particular state, such as crossing an adjacent bridge.
transition|A specification of the successor produced when a particular action is taken in a particular state.
goal-test|A predicate that checks whether a state satisfies the problem's success condition.
step-cost|The numerical expense of a single transition from one state to a successor under a given action.
path-cost|The total expense accumulated from the start along a particular route, usually the sum of its edge costs.
solution|A sequence of legal actions that leads from the starting state to a state satisfying the goal.
optimal-solution|A sequence of actions that reaches a goal with the smallest total cost among all feasible goal-reaching sequences.
state-space|The collection of world configurations reachable from a start and the legal transitions between them.
search-tree|A rooted representation of possible action sequences in which different branches may lead to the same world configuration.
search-node|A record of one route to a world configuration, including information such as its predecessor, last action and accumulated cost.
parent|A reference from a search record to the preceding record on its route, allowing the solution to be reconstructed backwards.
frontier|The collection of generated candidates currently waiting to be selected for processing.
reached|A record of states discovered so far, often paired with the best known route to each, including states still waiting for expansion.
closed|A collection that records which states have already had their successors examined.
generated|A candidate that has been constructed from a parent and a legal action, even if a duplicate check subsequently discards it.
popped|The operation of choosing and removing the next candidate according to the ordering of the worklist.
expanded|The act of applying the available actions to a selected node to examine its successors.
returned-path|The route reconstructed from the selected goal's predecessor links, which can omit many states examined during search.
duplicate|A newly encountered configuration that was already reached, possibly through a completely different branch.
cycle|A nonempty sequence of transitions that returns to a state already on the same route.
path-check|A test that rejects a successor when its state already occurs on the current chain of ancestors.
tree-search|A strategy that treats different routes as separate branches without globally recording which states have already been reached.
graph-search|A strategy that records previously encountered states so that routes meeting in the same state can be compared or discarded.
completeness|The guarantee that an algorithm finds a solution whenever one exists under its stated assumptions.
optimality|The guarantee that a returned solution has the lowest possible cost under the algorithm's assumptions.
time|A measure of how computational work grows with problem size, often expressed using the number of nodes generated or expanded.
space|A measure of the maximum amount of information that must be stored simultaneously during a search.
branching|The number of immediate successors of a node, usually taken as a maximum when deriving worst-case tree sizes.
depth|The number of edges on a shortest route in steps from the root to any goal.
max-depth|The greatest number of edges on any path from the root in the search tree, which may be unbounded.
fifo|A worklist rule that removes the entry that has been waiting the longest.
lifo|A worklist rule that removes the most recently inserted entry before the older ones.
priority|A data structure that selects the next entry according to a key, such as the smallest estimated total cost.
tie|A secondary ordering rule used when two candidates have equal primary priority.
bfs|A search strategy that explores one depth level at a time by appending children to the back of a queue.
dfs|A search strategy that follows one branch as deeply as possible before returning to alternatives, using a stack or recursion.
ucs|A search strategy that removes the node with the lowest cumulative path cost from the frontier.
dls|A depth-first procedure that tests for a goal but does not expand successors beyond a specified number of edges from the root.
cutoff|A distinction between stopping because the depth boundary was reached and reporting that the search space was exhausted without a solution.
ids|A strategy that repeatedly searches from the root with depth limits 0, 1, 2 and so on until it finds a goal or exhausts the space.
bidirectional|A strategy that searches forward from the start and backward from the goal, joining routes where the two searches meet.
best-first|A family of strategies that chooses the next frontier node according to a specified evaluation score.
greedy|A strategy that expands the frontier node with the smallest estimated remaining cost, ignoring the cost already paid.
astar|A strategy that expands the frontier node with the smallest sum of cost already paid and estimated cost still needed.
heuristic|A function that estimates the cost of a cheapest route from a state to a goal using information about the problem.
evaluation|The score used to rank search nodes. Adding cost already paid to estimated remaining cost yields an estimate for the entire route.
admissible|The property of an estimate that never exceeds the true cheapest remaining cost from any state to a goal.
consistent|The property requiring each state's estimate to be no greater than an outgoing edge's cost plus the successor's estimate.
reopen|Returning an already expanded state to the worklist after finding a cheaper path to it, so its successors can benefit from the improvement.
dominance|A comparison in which one admissible estimate is at least as large as another in every state.
relaxed|An estimate obtained by solving an easier problem optimally after removing restrictions while preserving the original feasible routes.
effective-branching|The average-like fan-out of a uniform tree that would have the observed node count at the observed solution depth.
pattern-db|A lookup table of exact solution distances in an abstract space that retains only selected features of the original problem.
landmark|An estimate derived from precomputed distances involving fixed reference states and appropriate triangle inequalities.
learned|An estimate of remaining cost produced by a model fitted to examples or experience, without an automatic guarantee against overestimation.
contour|A level of the search space containing nodes with the same estimated total solution cost.
weighted|A variant that multiplies the remaining-cost estimate by a factor, usually greater than one, before adding the cost already paid.
beam|A level-by-level strategy that keeps only a fixed number of the most promising candidates at each level and discards the rest.
idastar|A depth-first strategy that bounds estimated total cost and raises the bound to the smallest value exceeded in the previous pass.
rbfs|A recursive strategy that follows the best child up to the cost of the best alternative and backs up a revised estimate on returning.
sma|A strategy that, when memory fills, discards a worst-ranked leaf and records its estimate at its parent so the branch can be regenerated.
`,me=`normal-form|Specify all players, their available strategies and each player’s payoff at every combination of strategies.
profile|An ordered list containing exactly one chosen strategy for each player.
payoff-matrix|A rectangular display uses rows and columns for two players’ actions. Each cell gives their rewards in a fixed player order.
best-response|A choice that maximizes a player’s own expected payoff when everyone else’s strategies are held fixed. Several choices can tie.
strictly-dominant|This option beats every alternative for the player against every combination of opponents’ strategies, with a strict gain every time.
weakly-dominant|Compared with each alternative, this option is at least as good against every opposing choice and better against at least one.
strictly-dominated|There is a particular alternative that gives the player a higher payoff against every possible choice of the other players.
weakly-dominated|A particular alternative is never worse for the player and is better against at least one opposing choice. The original option can still tie for best in some cases.
iterated-elimination|Remove an option beaten everywhere by another, examine the smaller game, and repeat. An option can become removable after an opponent loses a choice.
pure|Use a deterministic complete plan: at each decision situation the prescribed action is fixed.
mixed|Assign probabilities to the player’s deterministic plans and choose according to that distribution.
nash|Given everybody else’s strategies, no individual can improve their own payoff by changing their strategy alone.
indifference|To find an interior randomized equilibrium, choose one player’s probabilities so the other player’s actions in their support earn equal expected payoffs.
maximin|Choose the strategy offering the highest guaranteed own payoff when the opponent can choose the least favorable response.
minimax|Choose the strategy that places the lowest possible ceiling on the opponent’s payoff even if they respond optimally.
coordination|Players benefit when their choices match or complement each other. Meeting at either of two locations can support different equilibria.
prisoners-dilemma|In the one-shot version, each player gains individually by defecting whatever the other does, yet both would prefer mutual cooperation to mutual defection.
social-welfare|A rule evaluates joint outcomes using the payoffs of all participants. Different aggregation rules can favor different distributions.
pareto-improvement|A change of outcome makes at least one participant better off while leaving every other participant at least as well off.
pareto-optimal|No feasible alternative can raise anyone’s payoff without lowering someone else’s payoff.
utilitarian|Rank feasible outcomes by the sum of the individual payoffs on the chosen scales.
egalitarian|Rank feasible outcomes by the payoff of the worst-off individual; select the outcome with the highest such minimum.
repeated|The same stage interaction takes place multiple times, and players can condition their later choices on observed history.
known-horizon|Everyone knows which round is last. With a unique one-shot equilibrium and additive payoffs, working back from that round selects the stage equilibrium throughout.
unknown-horizon|Players face a chance of another round after each current round, so credible future rewards or punishments can influence present choices.
backward-induction|Solve the final decision points first, then use their optimal continuation outcomes to work back through a finite perfect-information tree.
discount|A multiplier gives a future payoff its present weight. A payoff r two rounds from now is worth δ²r today.
grim-trigger|Cooperate at first and continue while nobody defects. After observing a deviation, defect in every remaining round.
tit-for-tat|Start with cooperation, then copy the opponent’s action from the immediately preceding round.
`,ge=Object.assign({"./english/agents.txt":ne,"./english/complex.txt":ae,"./english/csp.txt":ie,"./english/ethics.txt":se,"./english/extra.txt":oe,"./english/fol.txt":re,"./english/games.txt":ce,"./english/knowledge.txt":le,"./english/logic.txt":de,"./english/nlp.txt":he,"./english/planning.txt":ue,"./english/search.txt":pe,"./english/theory.txt":me}),P=new Map;for(const[r,a]of Object.entries(ge)){const c=r.split("/").pop().replace(".txt","");for(const h of a.trim().split(/\r?\n/)){const[m,t,...f]=h.split("|"),y=c+"/"+m.trim();if(!(t!=null&&t.trim())||f.length||P.has(y))throw Error("Invalid English definition: "+y);P.set(y,t.trim())}}const F=J.map(({id:r,topic:a,en:c})=>{const h=P.get(r);if(!h)throw Error("Missing English definition: "+r);return{id:r,topic:a,term:r==="search/ucs"?"Uniform-cost search (UCS)":c,explanation:h}});if(P.size!==F.length)throw Error("Unmatched English definitions");const S=new Map(F.map(r=>[r.id,r])),fe={games:"mcts selection expansion rollout backpropagation uct minimax alpha-beta expectiminimax",agents:"rationality peas model-reflex goal-agent utility-agent learning-agent",search:"formulation bfs dfs ucs ids greedy astar admissible consistent",complex:"hill annealing ga and-or belief lrta",csp:"constraint arc-consistency revise ac3 backtracking fc mac mrv lcv",theory:"best-response strictly-dominant nash mixed indifference pareto-optimal",logic:"entailment validity cnf resolution refutation dpll walksat",fol:"quantifier-order unification mgu fol-cnf fol-resolution fol-forward fol-backward",knowledge:"ontology inheritance partition fluent event-calculus description-logic",planning:"classical pddl result progression regression ignore-deletes hierarchical",nlp:"bigram markov laplace hmm viterbi pcfg cyk attention",ethics:"chinese-room differential-privacy fairness specification-gaming alignment"},U=Object.entries(fe).flatMap(([r,a])=>a.split(" ").map(c=>{const h=S.get(r+"/"+c);if(!h)throw Error("Unknown essential concept: "+r+"/"+c);return h})),M=r=>r==="essentials"?U:F.filter(a=>r==="all"?a.topic!=="extra":a.topic===r);function be({term:r,explanation:a,termSide:c,revealed:h,index:m,total:t,move:f,flip:y}){const[j,i]=g.useState(!1),b=g.useRef(null),A=g.useRef(!1),v=g.useRef({move:f,flip:y});v.current={move:f,flip:y},g.useEffect(()=>{function d(o){o.altKey||o.ctrlKey||o.metaKey||o.shiftKey||o.target instanceof HTMLElement&&o.target.closest("input,select,textarea,[contenteditable=true]")||(o.key==="ArrowLeft"||o.key==="ArrowRight"?(o.preventDefault(),i(!1),v.current.move(o.key==="ArrowLeft"?-1:1)):o.code==="Space"&&!o.repeat&&!(o.target instanceof HTMLElement&&o.target.closest("button,a,summary"))&&(o.preventDefault(),i(!1),v.current.flip()))}return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[]),g.useEffect(()=>{if(!j)return;const d=window.setTimeout(()=>h?v.current.move(1):v.current.flip(),h?6500:3500);return()=>window.clearTimeout(d)},[j,m,h]),g.useEffect(()=>()=>{var d;return(d=window.speechSynthesis)==null?void 0:d.cancel()},[m,c]);const N=!c&&a.includes("; ")&&a.split("; ").every(d=>d.includes(" — "))?a.split("; "):null;return e.jsxs("div",{className:"card-player",children:[e.jsxs("button",{className:"en-flip","aria-label":h?"Show front":"Reveal answer",onTouchStart:d=>{A.current=!1,b.current={x:d.touches[0].clientX,y:d.touches[0].clientY}},onTouchCancel:()=>{b.current=null},onTouchEnd:d=>{const o=b.current;if(b.current=null,!o)return;const k=d.changedTouches[0].clientX-o.x,w=d.changedTouches[0].clientY-o.y;Math.abs(k)>55&&Math.abs(k)>Math.abs(w)*1.5&&(A.current=!0,i(!1),f(k<0?1:-1))},onClick:()=>{if(A.current){A.current=!1;return}i(!1),y()},children:[e.jsx("small",{children:c?"TERM":"DEFINITION"}),e.jsx("span",{className:"card-face"+(c?" term-face":""),children:N?N.map((d,o)=>{const[k,w]=d.split(" — ");return e.jsxs("span",{className:"phase",children:[e.jsx("b",{children:o+1}),e.jsxs("span",{children:[e.jsx("strong",{children:k}),w]})]},k)}):c?r:a},m+":"+h),e.jsxs("span",{className:"flip-hint",children:[e.jsx(ee,{size:15}),"Tap to flip"]})]}),e.jsxs("div",{className:"player-controls",children:[e.jsx("button",{"aria-label":j?"Pause autoplay":"Start autoplay","aria-pressed":j,onClick:()=>i(!j),children:j?e.jsx(Z,{}):e.jsx(Y,{})}),e.jsxs("div",{className:"card-pager",children:[e.jsx("button",{"aria-label":"Previous card",disabled:!m,onClick:()=>{i(!1),f(-1)},children:e.jsx(Q,{})}),e.jsxs("b",{"aria-live":"polite",children:[m+1," / ",t]}),e.jsx("button",{"aria-label":"Next card",onClick:()=>{i(!1),f(1)},children:e.jsx($,{})})]}),"speechSynthesis"in window&&e.jsx("button",{"aria-label":"Read this side aloud",onClick:()=>{i(!1);const d=new SpeechSynthesisUtterance(c?r:a);d.lang="en-US",speechSynthesis.cancel(),speechSynthesis.speak(d)},children:e.jsx(te,{})})]})]})}const C=r=>S.get(r);function ve(r){try{const a=JSON.parse(localStorage.getItem(r)??"null");if(a!=null&&a.ids.length&&a.ids.every(c=>S.has(c))&&Array.isArray(a.matched)&&Array.isArray(a.missed)&&Number.isInteger(a.pos)&&a.pos>=0&&a.pos<=a.ids.length)return a}catch{}return null}function ye({mode:r,initialTopic:a,initialDirection:c,onMiss:h}){const m="kviss.english."+r+".v1",[t,f]=g.useState(()=>ve(m)),[y,j]=g.useState((t==null?void 0:t.topic)??a),[i,b]=g.useState((t==null?void 0:t.direction)??c),[A,v]=g.useState(!1),[N,d]=g.useState(!1),o=r==="choice";g.useLayoutEffect(()=>{try{t&&localStorage.setItem(m,JSON.stringify(t)),d(!1)}catch{d(!0)}},[t,m]);function k(){const s=crypto.getRandomValues(new Uint32Array(1))[0],p=z(M(y),s).slice(0,o?10:3).map(x=>x.id);f({topic:y,direction:o?i:"meaning",ids:p,seed:s,pos:0,answer:null,selected:null,matched:[],missed:[]}),v(!1)}const w=t&&(o?t.pos===t.ids.length:t.matched.length===t.ids.length);function q(s){if(!t||w)return;const p=o?t.ids[t.pos]:t.selected;if(!p||o&&t.answer!==null)return;const x=s!==p;x&&h(p,t.direction);const n=x&&!t.missed.includes(p)?[...t.missed,p]:t.missed;f({...t,answer:s,missed:n,matched:!o&&!x?[...t.matched,p]:t.matched,selected:!o&&!x?null:t.selected})}function _(s){const p=C(s.ids[s.pos]),x=z(M(s.topic),s.seed+s.pos).filter(u=>u.topic===p.topic&&u.id!==p.id),n=new Set([p.term.toLowerCase(),p.explanation.toLowerCase()]),l=[p.id];for(const u of x)if(!(n.has(u.term.toLowerCase())||n.has(u.explanation.toLowerCase()))&&(l.push(u.id),n.add(u.term.toLowerCase()),n.add(u.explanation.toLowerCase()),l.length===4))break;return z(l,s.seed+137*s.pos+71)}const R=s=>{var p;return s==="essentials"?"Course essentials":((p=I.find(x=>x.id===s))==null?void 0:p.english)??(s==="extra"?"Optional supplement · Chapter 25":"All core topics")};return e.jsxs("section",{className:"en-practice",children:[e.jsxs("a",{href:"#/english-flashcards",className:"back",children:[e.jsx(Q,{size:16}),"Back to flashcards"]}),N&&e.jsx("p",{role:"alert",children:"This browser could not save this round."}),!t||A?e.jsxs("div",{className:"white-box setup en-settings",children:[e.jsx("h2",{children:o?"Multiple choice":"Match pairs"}),e.jsx("p",{children:o?"Choose the matching term or explanation. Play up to ten questions per round.":"Select a term, then tap its explanation. Match every pair to finish."}),e.jsx("label",{htmlFor:"practice-topic",children:"Topic"}),e.jsx("select",{id:"practice-topic",value:y,onChange:s=>j(s.target.value),children:["essentials","all",...I.map(s=>s.id),"extra"].map(s=>e.jsx("option",{value:s,children:R(s)},s))}),o&&e.jsxs(e.Fragment,{children:[e.jsx("label",{htmlFor:"practice-direction",children:"Study direction"}),e.jsxs("select",{id:"practice-direction",value:i,onChange:s=>b(s.target.value),children:[e.jsx("option",{value:"meaning",children:"Term → Explanation"}),e.jsx("option",{value:"name",children:"Explanation → Term"})]})]}),e.jsxs("div",{className:"en-actions",children:[e.jsx("button",{className:"primary",onClick:k,children:"Start round"}),t&&!w&&e.jsx("button",{className:"secondary",onClick:()=>v(!1),children:"Resume round"})]})]}):w?e.jsxs("div",{className:"white-box",children:[e.jsx("h2",{children:"Round complete"}),e.jsxs("p",{children:[t.ids.length-t.missed.length," of ",t.ids.length," ",o?"correct":"pairs matched"," on the first try."]}),t.missed.length>0&&e.jsxs("p",{children:[t.missed.length," marked for your flashcard review queue."]}),e.jsxs("div",{className:"en-actions",children:[e.jsx("button",{className:"primary",onClick:k,children:"Play again"}),e.jsx("button",{className:"secondary",onClick:()=>v(!0),children:"Change settings"})]})]}):e.jsxs("div",{className:"white-box",children:[e.jsx("p",{className:"eyebrow",children:R(o?C(t.ids[t.pos]).topic:t.topic)}),e.jsxs("div",{className:"section-head en-status",children:[e.jsx("strong",{children:o?"Question "+(t.pos+1)+" of "+t.ids.length:t.matched.length+" of "+t.ids.length+" pairs matched"}),e.jsx("button",{className:"secondary",onClick:()=>v(!0),children:"Settings"})]}),o?e.jsxs(e.Fragment,{children:[e.jsx("h2",{children:C(t.ids[t.pos])[t.direction==="meaning"?"term":"explanation"]}),e.jsxs("p",{children:["Choose the matching ",t.direction==="meaning"?"explanation":"term","."]}),e.jsx("div",{className:"options",children:_(t).map(s=>e.jsx("button",{className:"option "+(t.answer!==null?s===t.ids[t.pos]?"correct":s===t.answer?"incorrect":"":""),disabled:t.answer!==null,onClick:()=>q(s),children:C(s)[t.direction==="meaning"?"explanation":"term"]},s))}),t.answer!==null&&e.jsxs(e.Fragment,{children:[e.jsx("p",{role:"status",children:t.answer===t.ids[t.pos]?"Correct.":"Added to review. Correct answer: "+C(t.ids[t.pos])[t.direction==="meaning"?"explanation":"term"]}),e.jsx("button",{className:"primary",onClick:()=>f({...t,pos:t.pos+1,answer:null}),children:t.pos+1===t.ids.length?"Finish round":"Next question"})]})]}):e.jsxs(e.Fragment,{children:[e.jsx("h2",{children:"Match each term to its explanation"}),e.jsxs("div",{className:"en-pairs",children:[e.jsxs("div",{children:[e.jsx("h3",{children:"Terms"}),t.ids.map(s=>e.jsx("button",{className:"option","aria-pressed":t.selected===s,disabled:t.matched.includes(s),onClick:()=>f({...t,selected:s,answer:null}),children:C(s).term},s))]}),e.jsxs("div",{children:[e.jsx("h3",{children:"Explanations"}),z(t.ids,t.seed+31).map(s=>e.jsx("button",{className:"option",disabled:!t.selected||t.matched.includes(s),onClick:()=>q(s),children:C(s).explanation},s))]})]}),e.jsx("p",{role:"status",children:t.answer!==null?t.selected?"Try another explanation. This term was added to review.":"Pair matched.":t.selected?"Choose its explanation.":"Choose a term to begin."})]})]})]})}const E={meaning:"Term → Explanation",name:"Explanation → Term"},V="kviss.english.h26.v1",L=F.filter(r=>r.topic!=="extra").length,B=r=>{var a;return r==="essentials"?"Course essentials":((a=I.find(c=>c.id===r))==null?void 0:a.english)??(r==="extra"?"Optional supplement · Chapter 25":"All core topics")};function we(){var r;try{const a=JSON.parse(localStorage.getItem(V)??"null");if((r=a==null?void 0:a.marks)!=null&&r.meaning&&a.marks.name&&Object.hasOwn(E,a.direction)){for(const c of["run","pausedDeck"]){const h=a[c];h&&(!Array.isArray(h.ids)||!h.ids.length||!h.ids.every(m=>S.has(m))||!Object.hasOwn(E,h.direction)||!Number.isInteger(h.pos)||h.pos<0||h.pos>h.ids.length)&&(a[c]=null)}return a}}catch{}return{marks:{meaning:{},name:{}},run:{ids:U.map(a=>a.id),pos:0,revealed:!1,direction:"meaning",topic:"essentials",review:!1},topic:"essentials",direction:"meaning",random:!1}}function ke({mode:r}){const[a,c]=g.useState(we),[h,m]=g.useState(!1),[t,f]=g.useState(!1),[y,j]=g.useState(!1);g.useEffect(()=>{var l;let n=!0;return(l=navigator.serviceWorker)==null||l.ready.then(()=>{n&&j(!0)}),()=>{n=!1}},[]),g.useLayoutEffect(()=>{try{localStorage.setItem(V,JSON.stringify(a)),f(!1)}catch{f(!0)}},[a]);const{run:i,direction:b,topic:A}=a,v=i&&!h,N=v&&i.pos===i.ids.length,d=M(A),o=d.filter(n=>a.marks[b][n.id]==="review"),k=F.filter(n=>n.topic!=="extra"&&a.marks[b][n.id]==="known").length,w=v&&!N?S.get(i.ids[i.pos]):void 0,q=d.filter(n=>a.marks[b][n.id]!=="known"),_=i?M(i.topic).filter(n=>a.marks[i.direction][n.id]==="review"):[];function R(n){c(l=>l.run?{...l,run:{...l.run,pos:Math.max(0,Math.min(l.run.ids.length,l.run.pos+n)),revealed:!1}}:l)}function s(){const n=a.pausedDeck;n&&(c(l=>({...l,run:n,topic:n.topic,direction:n.direction,pausedDeck:null})),m(!1))}function p(n,l=n?o:d,u=A,W=b){const D=l.map(T=>T.id);D.length&&(c(T=>({...T,topic:u,direction:W,pausedDeck:n?T.run&&!T.run.review&&T.run.pos<T.run.ids.length?T.run:T.pausedDeck:null,run:{ids:T.random?z(D,crypto.getRandomValues(new Uint32Array(1))[0]):D,pos:0,topic:u,direction:W,review:n,revealed:!1}})),m(!1))}function x(n){c(l=>{const u=l.run;return!(u!=null&&u.revealed)||u.pos>=u.ids.length?l:{...l,marks:{...l.marks,[u.direction]:{...l.marks[u.direction],[u.ids[u.pos]]:n}},run:{...u,pos:u.pos+1,revealed:!1}}})}return e.jsxs("section",{className:"english-section",lang:"en",children:[e.jsxs("p",{className:"eyebrow",children:[e.jsx(X,{size:16})," TDT4136 · AUTUMN 2026"]}),e.jsx("h1",{children:"English Flashcards"}),e.jsx("nav",{className:"en-modes","aria-label":"Study mode",children:[["cards","Flashcards"],["choice","Multiple choice"],["match","Match pairs"]].map(([n,l])=>e.jsx("a",{href:"#/english-flashcards"+(n==="cards"?"":"/"+n),"aria-current":r===n?"page":void 0,children:l},n))}),t&&e.jsx("p",{role:"alert",children:"This browser could not save your progress."}),r!=="cards"?e.jsx(ye,{mode:r,initialTopic:(i==null?void 0:i.topic)??A,initialDirection:(i==null?void 0:i.direction)??b,onMiss:(n,l)=>c(u=>({...u,marks:{...u.marks,[l]:{...u.marks[l],[n]:"review"}}}))},r):v?e.jsxs(e.Fragment,{children:[e.jsxs("p",{className:"lede",children:[B(i.topic)," · ",E[i.direction],i.review?" · Review queue":""]}),e.jsxs("div",{className:"en-queue-tools",children:[i.review&&a.pausedDeck&&e.jsxs("button",{className:"secondary",onClick:s,children:["Back to deck · Card ",a.pausedDeck.pos+1]}),!i.review&&w&&e.jsxs("button",{className:"secondary",disabled:!_.length,onClick:()=>p(!0,_,i.topic,i.direction),children:[e.jsx(G,{size:16})," Review queue (",_.length,")"]})]}),w?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"section-head en-status",children:[e.jsx("strong",{children:B(w.topic)}),e.jsx("button",{className:"secondary",onClick:()=>m(!0),children:"Deck settings"})]}),e.jsx(K,{english:!0,n:i.pos,total:i.ids.length}),e.jsx(be,{term:w.term,explanation:w.explanation,termSide:i.direction==="meaning"!==i.revealed,revealed:i.revealed,index:i.pos,total:i.ids.length,move:R,flip:()=>c(n=>n.run?{...n,run:{...n.run,revealed:!n.run.revealed}}:n)}),i.revealed&&e.jsxs("div",{className:"en-actions",children:[e.jsxs("button",{className:"secondary",onClick:()=>x("review"),children:[e.jsx(G,{size:17}),"Review again"]}),e.jsxs("button",{className:"primary",onClick:()=>x("known"),children:[e.jsx(H,{size:17}),"Know it"]})]})]}):e.jsxs("article",{className:"white-box",children:[e.jsx("h2",{children:"Deck complete"}),e.jsx("button",{className:"secondary",onClick:()=>R(-1),children:"Previous card"}),e.jsxs("p",{children:[i.ids.length," cards studied ·"," ",i.ids.filter(n=>a.marks[i.direction][n]==="review").length," ","marked for review"]}),i.ids.some(n=>a.marks[i.direction][n]==="review")&&e.jsx("button",{className:"primary",onClick:()=>p(!0,i.ids.filter(n=>a.marks[i.direction][n]==="review").map(n=>S.get(n)),i.topic,i.direction),children:"Study marked cards"}),e.jsx("button",{className:"primary",onClick:()=>{c(n=>({...n,direction:i.direction,topic:i.topic})),m(!0)},children:"Choose a deck"})]})]}):e.jsxs(e.Fragment,{children:[e.jsx("p",{className:"lede",children:"Choose a topic and practise recall in either direction."}),e.jsxs("div",{className:"white-box setup en-settings",children:[e.jsx("label",{htmlFor:"en-topic",children:"Topic"}),e.jsxs("select",{id:"en-topic",value:A,onChange:n=>c({...a,topic:n.target.value}),children:[e.jsxs("option",{value:"essentials",children:["Course essentials · ",U.length," cards"]}),e.jsxs("option",{value:"all",children:["Full syllabus · ",L," cards"]}),I.map(n=>e.jsx("option",{value:n.id,children:n.english},n.id)),e.jsx("option",{value:"extra",children:B("extra")})]}),e.jsx("label",{htmlFor:"en-direction",children:"Study direction"}),e.jsx("select",{id:"en-direction",value:b,onChange:n=>c({...a,direction:n.target.value}),children:Object.entries(E).map(([n,l])=>e.jsx("option",{value:n,children:l},n))}),e.jsxs("label",{className:"en-check",children:[e.jsx("input",{type:"checkbox",checked:a.random,onChange:n=>c({...a,random:n.target.checked})}),"Shuffle the deck"]}),e.jsxs("div",{className:"en-actions",children:[e.jsxs("button",{className:"primary",onClick:()=>p(!1),children:["Study ",d.length," cards"]}),q.length>0&&q.length<d.length&&e.jsxs("button",{className:"secondary",onClick:()=>p(!1,q),children:["Study remaining (",q.length,")"]}),e.jsxs("button",{className:"secondary",disabled:!o.length,onClick:()=>p(!0),children:["Review again (",o.length,")"]}),i&&i.pos<i.ids.length&&e.jsx("button",{className:"secondary",onClick:()=>m(!1),children:"Resume session"})]}),o.length>0&&e.jsxs("details",{className:"review-list",children:[e.jsxs("summary",{children:["Cards marked for review (",o.length,")"]}),e.jsx("ul",{children:o.map(n=>e.jsx("li",{children:n.term},n.id))})]})]}),e.jsxs("section",{className:"white-box setup",children:[e.jsx("h2",{children:"Core mastery"}),e.jsxs("p",{children:[k," of ",L," cards · ",E[b]]}),e.jsx(K,{english:!0,n:k,total:L})]})]}),e.jsxs("details",{className:"en-install",children:[e.jsx("summary",{children:"Use Kviss on your phone"}),e.jsxs("p",{children:[e.jsx("b",{children:"iPhone"})," · In Safari, open Share, then Add to Home Screen. Choose Open as Web App if offered."]}),e.jsxs("p",{children:[e.jsx("b",{children:"Android"})," · In Chrome, open the menu and choose Install app or Add to Home screen."]}),e.jsx("p",{children:"Your position, review queue and mastery are saved on this device. Clearing site data resets them."}),y&&e.jsxs("p",{role:"status",children:[e.jsx(H,{size:16})," Ready for offline study"]})]})]})}export{ke as default};
