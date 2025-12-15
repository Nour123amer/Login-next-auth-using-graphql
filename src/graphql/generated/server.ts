import { GraphQLClient, RequestOptions } from 'graphql-request';
import gql from 'graphql-tag';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: string; output: string; }
  Upload: { input: File; output: File; }
};

export type Address = {
  __typename?: 'Address';
  city: Scalars['String']['output'];
  country: Scalars['String']['output'];
  isDefault: Scalars['Boolean']['output'];
  postalCode?: Maybe<Scalars['String']['output']>;
  state?: Maybe<Scalars['String']['output']>;
  street?: Maybe<Scalars['String']['output']>;
};

export type AddressInput = {
  city: Scalars['String']['input'];
  country: Scalars['String']['input'];
  isDefault: Scalars['Boolean']['input'];
  postalCode?: InputMaybe<Scalars['String']['input']>;
  state?: InputMaybe<Scalars['String']['input']>;
  street?: InputMaybe<Scalars['String']['input']>;
};

export type ArchiveCourseInput = {
  archivedDate?: InputMaybe<Scalars['String']['input']>;
};

export type AuthResponse = {
  __typename?: 'AuthResponse';
  accessToken: Scalars['String']['output'];
  user: User;
};

export type ChangeCourseStatusInput = {
  date?: InputMaybe<Scalars['String']['input']>;
  status: Scalars['String']['input'];
};

export type ChangePasswordInput = {
  newPassword: Scalars['String']['input'];
  oldPassword: Scalars['String']['input'];
};

export type Course = {
  __typename?: 'Course';
  _id: Scalars['ID']['output'];
  archivedDate?: Maybe<Scalars['DateTime']['output']>;
  courseInformations?: Maybe<Array<Scalars['String']['output']>>;
  courseLevel: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  discount?: Maybe<Scalars['Float']['output']>;
  id: Scalars['ID']['output'];
  image?: Maybe<Scalars['String']['output']>;
  instructor: InstructorPublic;
  instructorId: InstructorPublic;
  introFilename?: Maybe<Scalars['String']['output']>;
  introKey?: Maybe<Scalars['String']['output']>;
  introUrl?: Maybe<Scalars['String']['output']>;
  isEnrolled?: Maybe<Scalars['Boolean']['output']>;
  isFavorite?: Maybe<Scalars['Boolean']['output']>;
  isWishlist?: Maybe<Scalars['Boolean']['output']>;
  language?: Maybe<Scalars['String']['output']>;
  lessons: Array<Lesson>;
  objectives?: Maybe<Array<Scalars['String']['output']>>;
  prerequisites: Array<Prerequisite>;
  price: Scalars['Float']['output'];
  publishDate?: Maybe<Scalars['DateTime']['output']>;
  salePrice: Scalars['Float']['output'];
  slug: Scalars['String']['output'];
  status: Scalars['String']['output'];
  title: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
  whatWillGain?: Maybe<Array<Scalars['String']['output']>>;
};

export type CourseConnection = {
  __typename?: 'CourseConnection';
  edges: Array<CourseEdge>;
  nodes: Array<Course>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type CourseEdge = {
  __typename?: 'CourseEdge';
  cursor: Scalars['String']['output'];
  node: Course;
};

export type CreateCourseInput = {
  courseInformations?: InputMaybe<Array<Scalars['String']['input']>>;
  courseLevel: Scalars['String']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  discount?: InputMaybe<Scalars['Float']['input']>;
  image?: InputMaybe<Scalars['String']['input']>;
  introFilename?: InputMaybe<Scalars['String']['input']>;
  introKey?: InputMaybe<Scalars['String']['input']>;
  introUrl?: InputMaybe<Scalars['String']['input']>;
  language?: InputMaybe<Scalars['String']['input']>;
  objectives?: InputMaybe<Array<Scalars['String']['input']>>;
  prerequisites?: InputMaybe<Array<PrerequisiteInput>>;
  price: Scalars['Float']['input'];
  slug?: InputMaybe<Scalars['String']['input']>;
  title: Scalars['String']['input'];
  whatWillGain?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type CreateLectureInput = {
  content?: InputMaybe<Scalars['String']['input']>;
  courseId?: InputMaybe<Scalars['String']['input']>;
  description: Scalars['String']['input'];
  fileKey?: InputMaybe<Scalars['String']['input']>;
  filename?: InputMaybe<Scalars['String']['input']>;
  lessonId: Scalars['String']['input'];
  link?: InputMaybe<Scalars['String']['input']>;
  questions?: InputMaybe<Array<QuizQuestionInput>>;
  quizType?: InputMaybe<Scalars['String']['input']>;
  title: Scalars['String']['input'];
  type: Scalars['String']['input'];
  videoStreamUrl?: InputMaybe<Scalars['String']['input']>;
};

export type CreateLessonInput = {
  courseId: Scalars['String']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  title: Scalars['String']['input'];
};

export type CreateOrderInput = {
  courseId: Scalars['ID']['input'];
};

export type EnrollCourseInput = {
  courseId: Scalars['ID']['input'];
};

export type Experience = {
  __typename?: 'Experience';
  company?: Maybe<Scalars['String']['output']>;
  current?: Maybe<Scalars['Boolean']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  endDate?: Maybe<Scalars['DateTime']['output']>;
  startDate: Scalars['DateTime']['output'];
  title: Scalars['String']['output'];
};

export type ExperienceInput = {
  company?: InputMaybe<Scalars['String']['input']>;
  current?: InputMaybe<Scalars['Boolean']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  endDate?: InputMaybe<Scalars['DateTime']['input']>;
  startDate: Scalars['DateTime']['input'];
  title: Scalars['String']['input'];
};

export type GoogleSignInInput = {
  idToken: Scalars['String']['input'];
  roles?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type InstructorInfo = {
  __typename?: 'InstructorInfo';
  experience?: Maybe<Array<Experience>>;
  interests?: Maybe<Array<Scalars['String']['output']>>;
  jobTitle?: Maybe<Scalars['String']['output']>;
  socialLinks?: Maybe<SocialLinks>;
  speaks?: Maybe<Array<LanguageInfo>>;
  teachesLanguages?: Maybe<Array<LanguageInfo>>;
};

export type InstructorInfoInput = {
  experience?: InputMaybe<Array<ExperienceInput>>;
  interests?: InputMaybe<Array<Scalars['String']['input']>>;
  jobTitle?: InputMaybe<Scalars['String']['input']>;
  socialLinks?: InputMaybe<SocialLinksInput>;
  speaks?: InputMaybe<Array<LanguageInfoInput>>;
  teachesLanguages?: InputMaybe<Array<LanguageInfoInput>>;
};

export type InstructorPublic = {
  __typename?: 'InstructorPublic';
  bio?: Maybe<Scalars['String']['output']>;
  courses: CourseConnection;
  education?: Maybe<Scalars['String']['output']>;
  firstName: Scalars['String']['output'];
  id: Scalars['String']['output'];
  instructorInfo?: Maybe<InstructorInfo>;
  lastName: Scalars['String']['output'];
  profilePicture?: Maybe<Scalars['String']['output']>;
  slug?: Maybe<Scalars['String']['output']>;
};


export type InstructorPublicCoursesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

export type LanguageInfo = {
  __typename?: 'LanguageInfo';
  isNative?: Maybe<Scalars['Boolean']['output']>;
  language: Scalars['String']['output'];
  score: Scalars['Float']['output'];
};

export type LanguageInfoInput = {
  isNative?: InputMaybe<Scalars['Boolean']['input']>;
  language: Scalars['String']['input'];
  score: Scalars['Float']['input'];
};

export type Lecture = {
  __typename?: 'Lecture';
  _id: Scalars['ID']['output'];
  content?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['DateTime']['output'];
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  description: Scalars['String']['output'];
  fileKey?: Maybe<Scalars['String']['output']>;
  filename?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  lesson: Lesson;
  lessonId: Scalars['ID']['output'];
  link?: Maybe<Scalars['String']['output']>;
  questions?: Maybe<Array<QuizQuestion>>;
  quizType?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  title: Scalars['String']['output'];
  type: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
  videoStreamUrl?: Maybe<Scalars['String']['output']>;
};

export type Lesson = {
  __typename?: 'Lesson';
  _id: Scalars['ID']['output'];
  course: Course;
  courseId: Scalars['ID']['output'];
  createdAt: Scalars['DateTime']['output'];
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  lectures: Array<Lecture>;
  title: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type LoginInput = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export type MessageResponse = {
  __typename?: 'MessageResponse';
  message: Scalars['String']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  archiveCourse: Course;
  cancelOrder: Order;
  changeCourseStatus: Course;
  changeMyPassword: MessageResponse;
  createCourse: Course;
  createLecture: Lecture;
  createLesson: Lesson;
  createOrder: Order;
  deleteCourse: Scalars['Boolean']['output'];
  deleteFile: Scalars['Boolean']['output'];
  deleteLecture: Scalars['Boolean']['output'];
  deleteLesson: Scalars['Boolean']['output'];
  deleteVideo: Scalars['Boolean']['output'];
  enrollCourse: UserCourse;
  forgetPassword: MessageResponse;
  getUploadSignedUrl: UploadSignedUrlResponse;
  getVideoUploadUrl: VideoUploadUrlResponse;
  googleSignIn: AuthResponse;
  joinAsInstructor: User;
  login: AuthResponse;
  logout: MessageResponse;
  processVideo: ProcessVideoResponse;
  publishCourse: Course;
  refreshToken: AuthResponse;
  resetPassword: MessageResponse;
  sendVerificationEmail: MessageResponse;
  signup: User;
  toggleFavoriteCourse: UserCourse;
  toggleWishlistCourse: UserCourse;
  unarchiveCourse: Course;
  updateCourse: Course;
  updateCourseProgress: UserCourse;
  updateInstructorInfo: User;
  updateLecture: Lecture;
  updateLesson: Lesson;
  updateUser: User;
  updateUserRoles: User;
  verifyEmail: MessageResponse;
};


export type MutationArchiveCourseArgs = {
  id: Scalars['ID']['input'];
  input: ArchiveCourseInput;
};


export type MutationCancelOrderArgs = {
  id: Scalars['ID']['input'];
};


export type MutationChangeCourseStatusArgs = {
  id: Scalars['ID']['input'];
  input: ChangeCourseStatusInput;
};


export type MutationChangeMyPasswordArgs = {
  input: ChangePasswordInput;
};


export type MutationCreateCourseArgs = {
  input: CreateCourseInput;
};


export type MutationCreateLectureArgs = {
  input: CreateLectureInput;
};


export type MutationCreateLessonArgs = {
  input: CreateLessonInput;
};


export type MutationCreateOrderArgs = {
  input: CreateOrderInput;
};


export type MutationDeleteCourseArgs = {
  id: Scalars['ID']['input'];
};


export type MutationDeleteFileArgs = {
  key: Scalars['String']['input'];
};


export type MutationDeleteLectureArgs = {
  id: Scalars['ID']['input'];
};


export type MutationDeleteLessonArgs = {
  id: Scalars['ID']['input'];
};


export type MutationDeleteVideoArgs = {
  m3u8Key: Scalars['String']['input'];
};


export type MutationEnrollCourseArgs = {
  input: EnrollCourseInput;
};


export type MutationForgetPasswordArgs = {
  email: Scalars['String']['input'];
};


export type MutationGetUploadSignedUrlArgs = {
  expiresIn?: InputMaybe<Scalars['Float']['input']>;
  filename: Scalars['String']['input'];
  folder?: InputMaybe<Scalars['String']['input']>;
  mimetype: Scalars['String']['input'];
};


export type MutationGetVideoUploadUrlArgs = {
  filename: Scalars['String']['input'];
  lessonId: Scalars['String']['input'];
};


export type MutationGoogleSignInArgs = {
  input: GoogleSignInInput;
};


export type MutationLoginArgs = {
  input: LoginInput;
};


export type MutationProcessVideoArgs = {
  lectureId: Scalars['ID']['input'];
  lessonId: Scalars['String']['input'];
  mp4Key: Scalars['String']['input'];
  videoId: Scalars['String']['input'];
};


export type MutationPublishCourseArgs = {
  id: Scalars['ID']['input'];
  input: PublishCourseInput;
};


export type MutationResetPasswordArgs = {
  newPassword: Scalars['String']['input'];
  oldPassword?: InputMaybe<Scalars['String']['input']>;
  token: Scalars['String']['input'];
};


export type MutationSendVerificationEmailArgs = {
  email: Scalars['String']['input'];
};


export type MutationSignupArgs = {
  input: SignupInput;
};


export type MutationToggleFavoriteCourseArgs = {
  courseId: Scalars['ID']['input'];
};


export type MutationToggleWishlistCourseArgs = {
  courseId: Scalars['ID']['input'];
};


export type MutationUnarchiveCourseArgs = {
  id: Scalars['ID']['input'];
};


export type MutationUpdateCourseArgs = {
  id: Scalars['ID']['input'];
  input: UpdateCourseInput;
};


export type MutationUpdateCourseProgressArgs = {
  input: UpdateProgressInput;
};


export type MutationUpdateInstructorInfoArgs = {
  id?: InputMaybe<Scalars['ID']['input']>;
  input: UpdateInstructorInfoInput;
};


export type MutationUpdateLectureArgs = {
  id: Scalars['ID']['input'];
  input: UpdateLectureInput;
};


export type MutationUpdateLessonArgs = {
  id: Scalars['ID']['input'];
  input: UpdateLessonInput;
};


export type MutationUpdateUserArgs = {
  id: Scalars['ID']['input'];
  input: UpdateUserInput;
};


export type MutationUpdateUserRolesArgs = {
  id: Scalars['ID']['input'];
  input: UpdateRolesInput;
};


export type MutationVerifyEmailArgs = {
  token: Scalars['String']['input'];
};

export type Order = {
  __typename?: 'Order';
  _id: Scalars['ID']['output'];
  course: Course;
  courseId: Scalars['ID']['output'];
  createdAt: Scalars['DateTime']['output'];
  discount?: Maybe<Scalars['Float']['output']>;
  finalPrice: Scalars['Float']['output'];
  id: Scalars['String']['output'];
  orderNumber: Scalars['String']['output'];
  price: Scalars['Float']['output'];
  status: OrderStatus;
  updatedAt: Scalars['DateTime']['output'];
  user: User;
  userId: Scalars['ID']['output'];
};

/** Status of the order */
export enum OrderStatus {
  Cancelled = 'CANCELLED',
  Completed = 'COMPLETED',
  Pending = 'PENDING'
}

export type PageInfo = {
  __typename?: 'PageInfo';
  endCursor?: Maybe<Scalars['String']['output']>;
  hasNextPage: Scalars['Boolean']['output'];
  hasPreviousPage: Scalars['Boolean']['output'];
  startCursor?: Maybe<Scalars['String']['output']>;
};

export type Prerequisite = {
  __typename?: 'Prerequisite';
  description?: Maybe<Scalars['String']['output']>;
  link?: Maybe<Scalars['String']['output']>;
  title: Scalars['String']['output'];
};

export type PrerequisiteInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  link?: InputMaybe<Scalars['String']['input']>;
  title: Scalars['String']['input'];
};

export type ProcessVideoResponse = {
  __typename?: 'ProcessVideoResponse';
  masterPlaylistKey: Scalars['String']['output'];
  processingComplete: Scalars['Boolean']['output'];
  variants: Array<QualityVariant>;
  videoId: Scalars['String']['output'];
  videoStreamUrl: Scalars['String']['output'];
};

export type PublishCourseInput = {
  publishDate?: InputMaybe<Scalars['String']['input']>;
};

export type QualityVariant = {
  __typename?: 'QualityVariant';
  bandwidth: Scalars['Float']['output'];
  playlistKey: Scalars['String']['output'];
  quality: Scalars['String']['output'];
  resolution: Scalars['String']['output'];
};

export type Query = {
  __typename?: 'Query';
  course: Course;
  courseBySlug: Course;
  /** @deprecated Use coursesConnection for pagination */
  courses?: Maybe<Array<Course>>;
  coursesConnection: CourseConnection;
  getMyUserInfo: User;
  getSignedUrl: SignedUrlResponse;
  hasPurchasedCourse: Scalars['Boolean']['output'];
  instructorBySlug: InstructorPublic;
  instructorInfo?: Maybe<InstructorInfo>;
  isCourseFavorite: Scalars['Boolean']['output'];
  isCourseInWishlist: Scalars['Boolean']['output'];
  isEnrolledInCourse: Scalars['Boolean']['output'];
  languages: Array<Scalars['String']['output']>;
  lecture: Lecture;
  lectures: Array<Lecture>;
  lecturesByLesson: Array<Lecture>;
  lesson: Lesson;
  lessons: Array<Lesson>;
  lessonsByCourse: Array<Lesson>;
  myCourses: Array<Course>;
  myEnrolledCourses: Array<UserCourse>;
  myFavoriteCourses: Array<UserCourse>;
  myOrders: Array<Order>;
  myWishlistCourses: Array<UserCourse>;
  order: Order;
  orderByOrderNumber: Order;
  user: User;
  userCourse?: Maybe<UserCourse>;
  users: Array<User>;
  verifyForgetPasswordToken: VerifyTokenResponse;
};


export type QueryCourseArgs = {
  id: Scalars['ID']['input'];
};


export type QueryCourseBySlugArgs = {
  slug: Scalars['String']['input'];
};


export type QueryCoursesConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryGetSignedUrlArgs = {
  expiresIn?: InputMaybe<Scalars['Float']['input']>;
  key: Scalars['String']['input'];
};


export type QueryHasPurchasedCourseArgs = {
  courseId: Scalars['ID']['input'];
};


export type QueryInstructorBySlugArgs = {
  slug: Scalars['String']['input'];
};


export type QueryInstructorInfoArgs = {
  id?: InputMaybe<Scalars['ID']['input']>;
};


export type QueryIsCourseFavoriteArgs = {
  courseId: Scalars['ID']['input'];
};


export type QueryIsCourseInWishlistArgs = {
  courseId: Scalars['ID']['input'];
};


export type QueryIsEnrolledInCourseArgs = {
  courseId: Scalars['ID']['input'];
};


export type QueryLectureArgs = {
  id: Scalars['ID']['input'];
};


export type QueryLecturesByLessonArgs = {
  lessonId: Scalars['ID']['input'];
};


export type QueryLessonArgs = {
  id: Scalars['ID']['input'];
};


export type QueryLessonsByCourseArgs = {
  courseId: Scalars['ID']['input'];
};


export type QueryOrderArgs = {
  id: Scalars['ID']['input'];
};


export type QueryOrderByOrderNumberArgs = {
  orderNumber: Scalars['String']['input'];
};


export type QueryUserArgs = {
  id: Scalars['ID']['input'];
};


export type QueryUserCourseArgs = {
  courseId: Scalars['ID']['input'];
};


export type QueryVerifyForgetPasswordTokenArgs = {
  token: Scalars['String']['input'];
};

export type QuizOption = {
  __typename?: 'QuizOption';
  index: Scalars['Float']['output'];
  text: Scalars['String']['output'];
};

export type QuizOptionInput = {
  index: Scalars['Float']['input'];
  text: Scalars['String']['input'];
};

export type QuizQuestion = {
  __typename?: 'QuizQuestion';
  audioUrl?: Maybe<Scalars['String']['output']>;
  correctAnswers: Array<Scalars['Float']['output']>;
  imageUrl?: Maybe<Scalars['String']['output']>;
  options: Array<QuizOption>;
  question?: Maybe<Scalars['String']['output']>;
  questionType: Scalars['String']['output'];
  type: Scalars['String']['output'];
};

export type QuizQuestionInput = {
  audioUrl?: InputMaybe<Scalars['String']['input']>;
  correctAnswers: Array<Scalars['Float']['input']>;
  imageUrl?: InputMaybe<Scalars['String']['input']>;
  options: Array<QuizOptionInput>;
  question?: InputMaybe<Scalars['String']['input']>;
  questionType: Scalars['String']['input'];
  type: Scalars['String']['input'];
};

export type SignedUrlResponse = {
  __typename?: 'SignedUrlResponse';
  expiresIn: Scalars['Int']['output'];
  url: Scalars['String']['output'];
};

export type SignupInput = {
  email: Scalars['String']['input'];
  firstName: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  password: Scalars['String']['input'];
  phone: Scalars['String']['input'];
  roles?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type SocialLinks = {
  __typename?: 'SocialLinks';
  facebook?: Maybe<Scalars['String']['output']>;
  instagram?: Maybe<Scalars['String']['output']>;
  twitter?: Maybe<Scalars['String']['output']>;
  website?: Maybe<Scalars['String']['output']>;
  whatsapp?: Maybe<Scalars['String']['output']>;
  youtube?: Maybe<Scalars['String']['output']>;
};

export type SocialLinksInput = {
  facebook?: InputMaybe<Scalars['String']['input']>;
  instagram?: InputMaybe<Scalars['String']['input']>;
  twitter?: InputMaybe<Scalars['String']['input']>;
  website?: InputMaybe<Scalars['String']['input']>;
  whatsapp?: InputMaybe<Scalars['String']['input']>;
  youtube?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateCourseInput = {
  courseInformations?: InputMaybe<Array<Scalars['String']['input']>>;
  courseLevel?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  discount?: InputMaybe<Scalars['Float']['input']>;
  image?: InputMaybe<Scalars['String']['input']>;
  introFilename?: InputMaybe<Scalars['String']['input']>;
  introKey?: InputMaybe<Scalars['String']['input']>;
  introUrl?: InputMaybe<Scalars['String']['input']>;
  language?: InputMaybe<Scalars['String']['input']>;
  objectives?: InputMaybe<Array<Scalars['String']['input']>>;
  prerequisites?: InputMaybe<Array<PrerequisiteInput>>;
  price?: InputMaybe<Scalars['Float']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  whatWillGain?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type UpdateInstructorInfoInput = {
  instructorInfo?: InputMaybe<InstructorInfoInput>;
};

export type UpdateLectureInput = {
  content?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  fileKey?: InputMaybe<Scalars['String']['input']>;
  filename?: InputMaybe<Scalars['String']['input']>;
  link?: InputMaybe<Scalars['String']['input']>;
  questions?: InputMaybe<Array<QuizQuestionInput>>;
  quizType?: InputMaybe<Scalars['String']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  videoStreamUrl?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateLessonInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateProgressInput = {
  courseId: Scalars['ID']['input'];
  lastAccessedLectureId?: InputMaybe<Scalars['ID']['input']>;
  lastAccessedLessonId?: InputMaybe<Scalars['ID']['input']>;
  lectureId?: InputMaybe<Scalars['ID']['input']>;
  lessonId?: InputMaybe<Scalars['ID']['input']>;
};

export type UpdateRolesInput = {
  roles: Array<Scalars['String']['input']>;
};

export type UpdateUserInput = {
  addresses?: InputMaybe<Array<AddressInput>>;
  age?: InputMaybe<Scalars['String']['input']>;
  bio?: InputMaybe<Scalars['String']['input']>;
  education?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  gender?: InputMaybe<Scalars['String']['input']>;
  instructorInfo?: InputMaybe<InstructorInfoInput>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  password?: InputMaybe<Scalars['String']['input']>;
  phone?: InputMaybe<Scalars['String']['input']>;
  profilePicture?: InputMaybe<Scalars['String']['input']>;
  roles?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type UploadSignedUrlResponse = {
  __typename?: 'UploadSignedUrlResponse';
  expiresIn: Scalars['Int']['output'];
  key: Scalars['String']['output'];
  uploadUrl: Scalars['String']['output'];
};

export type User = {
  __typename?: 'User';
  addresses?: Maybe<Array<Address>>;
  age?: Maybe<Scalars['String']['output']>;
  bio?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['DateTime']['output'];
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  education?: Maybe<Scalars['String']['output']>;
  email: Scalars['String']['output'];
  firstName: Scalars['String']['output'];
  gender?: Maybe<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  instructorInfo?: Maybe<InstructorInfo>;
  isProfileComplete: Scalars['Boolean']['output'];
  isVerified: Scalars['Boolean']['output'];
  lastName: Scalars['String']['output'];
  phone?: Maybe<Scalars['String']['output']>;
  profilePicture?: Maybe<Scalars['String']['output']>;
  registrationStrategy: Scalars['String']['output'];
  roles: Array<Scalars['String']['output']>;
  slug?: Maybe<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};

export type UserCourse = {
  __typename?: 'UserCourse';
  _id: Scalars['ID']['output'];
  completedAt?: Maybe<Scalars['DateTime']['output']>;
  completedLectureIds: Array<Scalars['String']['output']>;
  completedLessonIds: Array<Scalars['String']['output']>;
  course: Course;
  courseId: Scalars['ID']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['String']['output'];
  isEnrolled: Scalars['Boolean']['output'];
  isFavorite: Scalars['Boolean']['output'];
  isWishlist: Scalars['Boolean']['output'];
  lastAccessedLectureId?: Maybe<Scalars['String']['output']>;
  lastAccessedLessonId?: Maybe<Scalars['String']['output']>;
  progressPercentage: Scalars['Float']['output'];
  startedAt?: Maybe<Scalars['DateTime']['output']>;
  updatedAt: Scalars['DateTime']['output'];
  user: User;
  userId: Scalars['ID']['output'];
};

export type VerifyTokenResponse = {
  __typename?: 'VerifyTokenResponse';
  email?: Maybe<Scalars['String']['output']>;
  valid: Scalars['Boolean']['output'];
};

export type VideoUploadUrlResponse = {
  __typename?: 'VideoUploadUrlResponse';
  key: Scalars['String']['output'];
  uploadUrl: Scalars['String']['output'];
  videoId: Scalars['String']['output'];
};

export type LoginMutationVariables = Exact<{
  input: LoginInput;
}>;


export type LoginMutation = { __typename?: 'Mutation', login: { __typename?: 'AuthResponse', accessToken: string, user: { __typename?: 'User', id: string, email: string, firstName: string, lastName: string, roles: Array<string>, isVerified: boolean, createdAt: string } } };

export type SignupMutationVariables = Exact<{
  input: SignupInput;
}>;


export type SignupMutation = { __typename?: 'Mutation', signup: { __typename?: 'User', id: string, email: string, firstName: string, lastName: string, roles: Array<string>, isVerified: boolean, createdAt: string } };


export const LoginDocument = gql`
    mutation Login($input: LoginInput!) {
  login(input: $input) {
    accessToken
    user {
      id
      email
      firstName
      lastName
      roles
      isVerified
      createdAt
    }
  }
}
    `;
export const SignupDocument = gql`
    mutation Signup($input: SignupInput!) {
  signup(input: $input) {
    id
    email
    firstName
    lastName
    roles
    isVerified
    createdAt
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export type GoogleSignInMutationVariables = Exact<{
  input: GoogleSignInInput;
}>;

export const GoogleSignInDocument = gql`
    mutation GoogleSignIn($input: GoogleSignInInput!) {
  googleSignIn(input: $input) {
    accessToken
    user {
      id
      email
      firstName
      lastName
      roles
      isVerified
      createdAt
    }
  }
}
    `;

export type GoogleSignInMutation = { __typename?: 'Mutation', googleSignIn: { __typename?: 'AuthResponse', accessToken: string, user: { __typename?: 'User', id: string, email: string, firstName: string, lastName: string, roles: Array<string>, isVerified: boolean, createdAt: string } } };


export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    Login(variables: LoginMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<LoginMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<LoginMutation>({ document: LoginDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'Login', 'mutation', variables);
    },
    Signup(variables: SignupMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<SignupMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<SignupMutation>({ document: SignupDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'Signup', 'mutation', variables);
    },
     GoogleSignIn(variables: GoogleSignInMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<GoogleSignInMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<GoogleSignInMutation>({ document: GoogleSignInDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'GoogleSignIn', 'mutation', variables);
    },
  };
}
export type Sdk = ReturnType<typeof getSdk>;