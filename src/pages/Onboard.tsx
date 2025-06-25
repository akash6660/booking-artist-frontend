
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import Layout from '../components/Layout';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Checkbox } from '../components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Label } from '../components/ui/label';
import { useToast } from '../hooks/use-toast';
import { Upload, User, MapPin, DollarSign, Languages, Palette } from 'lucide-react';

interface OnboardingFormData {
  name: string;
  bio: string;
  location: string;
  priceRange: string;
  profileImage: FileList;
}

const Onboard = () => {
  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<OnboardingFormData>();
  const { toast } = useToast();
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);

  const categories = ['Singer', 'Dancer', 'DJ', 'Speaker', 'Comedian', 'Magician', 'Band', 'Instrumentalist'];
  const languages = ['English', 'Hindi', 'Spanish', 'French', 'German', 'Italian', 'Mandarin', 'Japanese'];
  const priceRanges = ['$500-$1000', '$1000-$2500', '$2500-$5000', '$5000+'];

  const handleCategoryChange = (category: string, checked: boolean) => {
    if (checked) {
      setSelectedCategories([...selectedCategories, category]);
    } else {
      setSelectedCategories(selectedCategories.filter(c => c !== category));
    }
  };

  const handleLanguageChange = (language: string, checked: boolean) => {
    if (checked) {
      setSelectedLanguages([...selectedLanguages, language]);
    } else {
      setSelectedLanguages(selectedLanguages.filter(l => l !== language));
    }
  };

  const onSubmit = (data: OnboardingFormData) => {
    const formData = {
      ...data,
      categories: selectedCategories,
      languages: selectedLanguages,
    };
    
    console.log('Artist onboarding data:', formData);
    toast({
      title: "Application Submitted!",
      description: "Your artist profile has been submitted for review. We'll contact you soon!",
    });
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* 3D Header */}
          <div className="text-center mb-12 transform hover:scale-105 transition-transform duration-300">
            <div className="relative">
              <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4 transform perspective-1000 rotateX-12">
                Join as Artist
              </h1>
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full opacity-70 animate-pulse"></div>
              <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full opacity-50 animate-bounce"></div>
            </div>
            <p className="text-xl text-gray-600 mt-4">
              Showcase your talent and connect with event planners worldwide
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            {/* Personal Information Card */}
            <Card className="shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 bg-white/80 backdrop-blur-sm border-0">
              <CardHeader className="bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-t-lg">
                <CardTitle className="flex items-center space-x-2">
                  <User className="w-6 h-6" />
                  <span>Personal Information</span>
                </CardTitle>
                <CardDescription className="text-purple-100">
                  Tell us about yourself
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      {...register('name', { required: 'Name is required' })}
                      className="shadow-md focus:shadow-lg transition-shadow duration-200"
                      placeholder="Enter your full name"
                    />
                    {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location *</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                      <Input
                        id="location"
                        {...register('location', { required: 'Location is required' })}
                        className="pl-10 shadow-md focus:shadow-lg transition-shadow duration-200"
                        placeholder="City, Country"
                      />
                    </div>
                    {errors.location && <p className="text-red-500 text-sm">{errors.location.message}</p>}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bio">Bio *</Label>
                  <Textarea
                    id="bio"
                    {...register('bio', { required: 'Bio is required' })}
                    className="min-h-[120px] shadow-md focus:shadow-lg transition-shadow duration-200"
                    placeholder="Tell us about your artistic journey, experience, and what makes you unique..."
                  />
                  {errors.bio && <p className="text-red-500 text-sm">{errors.bio.message}</p>}
                </div>
              </CardContent>
            </Card>

            {/* Categories Card */}
            <Card className="shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 bg-white/80 backdrop-blur-sm border-0">
              <CardHeader className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-t-lg">
                <CardTitle className="flex items-center space-x-2">
                  <Palette className="w-6 h-6" />
                  <span>Performance Categories</span>
                </CardTitle>
                <CardDescription className="text-blue-100">
                  Select all categories that apply to you
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {categories.map((category) => (
                    <div key={category} className="flex items-center space-x-2 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <Checkbox
                        id={category}
                        checked={selectedCategories.includes(category)}
                        onCheckedChange={(checked) => handleCategoryChange(category, checked as boolean)}
                      />
                      <Label htmlFor={category} className="cursor-pointer">{category}</Label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Languages Card */}
            <Card className="shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 bg-white/80 backdrop-blur-sm border-0">
              <CardHeader className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-t-lg">
                <CardTitle className="flex items-center space-x-2">
                  <Languages className="w-6 h-6" />
                  <span>Languages Spoken</span>
                </CardTitle>
                <CardDescription className="text-indigo-100">
                  Select all languages you can perform in
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {languages.map((language) => (
                    <div key={language} className="flex items-center space-x-2 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <Checkbox
                        id={language}
                        checked={selectedLanguages.includes(language)}
                        onCheckedChange={(checked) => handleLanguageChange(language, checked as boolean)}
                      />
                      <Label htmlFor={language} className="cursor-pointer">{language}</Label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Pricing & Media Card */}
            <Card className="shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 bg-white/80 backdrop-blur-sm border-0">
              <CardHeader className="bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-t-lg">
                <CardTitle className="flex items-center space-x-2">
                  <DollarSign className="w-6 h-6" />
                  <span>Pricing & Media</span>
                </CardTitle>
                <CardDescription className="text-green-100">
                  Set your pricing and upload profile image
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="priceRange">Fee Range *</Label>
                    <Select onValueChange={(value) => setValue('priceRange', value)}>
                      <SelectTrigger className="shadow-md focus:shadow-lg transition-shadow duration-200">
                        <SelectValue placeholder="Select your fee range" />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        {priceRanges.map((range) => (
                          <SelectItem key={range} value={range}>
                            {range}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="profileImage">Profile Image</Label>
                    <div className="relative">
                      <Upload className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                      <Input
                        id="profileImage"
                        type="file"
                        accept="image/*"
                        {...register('profileImage')}
                        className="pl-10 shadow-md focus:shadow-lg transition-shadow duration-200"
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Submit Button */}
            <div className="text-center pt-6">
              <Button
                type="submit"
                size="lg"
                className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 hover:from-purple-700 hover:via-blue-700 hover:to-indigo-700 text-white px-12 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                Submit Application
              </Button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default Onboard;
