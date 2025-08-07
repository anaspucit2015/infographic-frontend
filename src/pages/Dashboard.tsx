import React, { useState } from "react";
import FooterPage from "@/components/Footer";
import { BarChart3, FileText, Crown, Zap, Home, Plus, Star, Info, Mail, LogOut, User, Menu } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { getTemplatesByUserId } from "@/services/templateService";

const sidebarLinks = [
  { name: "Home", path: "/", icon: <Home className="w-5 h-5" />, collapsedIcon: <Home className="w-8 h-8" /> },
  { name: "Create", path: "/create", icon: <Plus className="w-5 h-5" />, collapsedIcon: <Plus className="w-8 h-8" /> },
  { name: "Upgrade", path: "/subscribe", icon: <Star className="w-5 h-5" />, collapsedIcon: <Star className="w-8 h-8" /> },
  { name: "About", path: "/about", icon: <Info className="w-5 h-5" />, collapsedIcon: <Info className="w-8 h-8" /> },
  { name: "Contact", path: "/contact", icon: <Mail className="w-5 h-5" />, collapsedIcon: <Mail className="w-8 h-8" /> },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [currentView, setCurrentView] = useState("home");
  
  const dispatch = useAppDispatch();
  const { templates } = useAppSelector(state => state.templates);
  const userTemplates = user ? getTemplatesByUserId(templates, user.id) : [];

  const userStats = {
    templatesCreated: 12,
    totalTemplates: 50,
    remainingTemplates: 38,
    currentPackage: "Pro",
    packageFeatures: ["Unlimited Templates", "Priority Support", "Advanced Export"],
    usagePercentage: (12 / 50) * 100
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleSidebarClick = (view: string) => {
    setCurrentView(view);
  };

  const renderContent = () => {
    switch (currentView) {
      case "home":
        return (
          <div>
            <h1 className="text-3xl font-bold mb-6">Welcome to your Dashboard!</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <FileText className="w-8 h-8 text-blue-500 mr-3" />
                    <h3 className="text-lg font-semibold">Templates Created</h3>
                  </div>
                </div>
                <div className="text-3xl font-bold text-blue-600 mb-2">{userStats.templatesCreated}</div>
                <div className="text-sm text-gray-600">Out of {userStats.totalTemplates} total</div>
                <div className="mt-3">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full transition-all duration-300" 
                      style={{ width: `${userStats.usagePercentage}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{userStats.usagePercentage.toFixed(1)}% used</div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <Zap className="w-8 h-8 text-green-500 mr-3" />
                    <h3 className="text-lg font-semibold">Remaining</h3>
                  </div>
                </div>
                <div className="text-3xl font-bold text-green-600 mb-2">{userStats.remainingTemplates}</div>
                <div className="text-sm text-gray-600">Templates left in your package</div>
                <div className="mt-3">
                  <div className="text-xs text-green-600 font-medium">
                    {userStats.remainingTemplates > 10 ? "Plenty of templates left!" : "Consider upgrading soon"}
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <Crown className="w-8 h-8 text-purple-500 mr-3" />
                    <h3 className="text-lg font-semibold">Current Package</h3>
                  </div>
                </div>
                <div className="text-3xl font-bold text-purple-600 mb-2">{userStats.currentPackage}</div>
                <div className="text-sm text-gray-600 mb-3">Active subscription</div>
                <div className="space-y-1">
                  {userStats.packageFeatures.map((feature, index) => (
                    <div key={index} className="text-xs text-gray-600 flex items-center">
                      <div className="w-1 h-1 bg-purple-500 rounded-full mr-2"></div>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4">Recent Projects</h2>
              {userTemplates.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {userTemplates.slice(0, 6).map((template: Template) => (
                    <div key={template.id} className="bg-white rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 cursor-pointer">
                      <div className="p-4">
                        <div className="flex items-center gap-3 mb-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            template.type === 'infographic' ? 'bg-blue-100' :
                            template.type === 'carousel' ? 'bg-green-100' : 'bg-purple-100'
                          }`}>
                            {template.type === 'infographic' && <BarChart3 className="w-4 h-4 text-blue-600" />}
                            {template.type === 'carousel' && <div className="flex gap-1">
                              <div className="w-1 h-4 bg-green-600 rounded"></div>
                              <div className="w-1 h-4 bg-green-600 rounded"></div>
                              <div className="w-1 h-4 bg-green-600 rounded"></div>
                            </div>}
                            {template.type === 'simple-graphic' && <div className="w-4 h-4 border-2 border-purple-600 rounded"></div>}
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-800 text-sm">{template.title}</h3>
                            <p className="text-xs text-gray-500">{template.type} • {new Date(template.createdAt).toLocaleDateString()}</p>
                          </div>
                        </div>
                        <div className={`rounded-lg p-3 mb-3 ${
                          template.type === 'infographic' ? 'bg-gradient-to-br from-blue-50 to-green-50' :
                          template.type === 'carousel' ? 'bg-gradient-to-br from-green-50 to-blue-50' :
                          'bg-gradient-to-br from-purple-50 to-pink-50'
                        }`}>
                          <div className="text-xs font-medium text-gray-700 text-center">
                            {template.content?.title || 'Template Preview'}
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>{template.status}</span>
                          <span>👁️ {template.viewCount || 0} views</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow p-6">
                  <div className="text-center text-gray-500">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Plus className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-700 mb-2">No templates yet</h3>
                    <p className="text-gray-500 mb-4">Start creating your first infographic to see it here!</p>
                    <button 
                      onClick={() => setCurrentView("create")} 
                      className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                    >
                      Create Your First Template
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
              <div className="flex gap-4">
                <button 
                  onClick={() => setCurrentView("create")}
                  className="bg-blue-800 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-900 transition"
                >
                  Create Infographic
                </button>
                <button 
                  onClick={() => setCurrentView("create")}
                  className="bg-gray-200 text-blue-800 px-6 py-3 rounded-lg font-bold hover:bg-gray-300 transition"
                >
                  Browse Templates
                </button>
                <button 
                  onClick={() => setCurrentView("upgrade")}
                  className="bg-purple-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-purple-700 transition"
                >
                  Upgrade Package
                </button>
              </div>
            </div>
          </div>
        );

      case "create":
        return (
          <div>
            <h1 className="text-3xl font-bold mb-6">Create Infographic</h1>
            
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 mb-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Plus className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">Choose Your Creation Type</h2>
                  <p className="text-gray-600">Select the perfect format for your content</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 group cursor-pointer">
                <div 
                  onClick={() => navigate("/create/infographic")}
                  className="p-6"
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
                    <BarChart3 className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Infographic</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Create beautiful, data-driven infographics perfect for LinkedIn posts and presentations.
                  </p>
                  <div className="space-y-2 text-xs text-gray-500">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                      <span>Professional templates</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                      <span>Data visualization</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                      <span>High-quality exports</span>
                    </div>
                  </div>
                  <button className="w-full mt-4 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                    Create Infographic
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 group cursor-pointer">
                <div 
                  onClick={() => navigate("/create/carousel")}
                  className="p-6"
                >
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-200 transition-colors">
                    <div className="flex gap-1">
                      <div className="w-2 h-6 bg-green-600 rounded"></div>
                      <div className="w-2 h-6 bg-green-600 rounded"></div>
                      <div className="w-2 h-6 bg-green-600 rounded"></div>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Carousel</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Design engaging carousel posts with multiple slides for storytelling and tutorials.
                  </p>
                  <div className="space-y-2 text-xs text-gray-500">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                      <span>Multi-slide layouts</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                      <span>Storytelling format</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                      <span>LinkedIn optimized</span>
                    </div>
                  </div>
                  <button className="w-full mt-4 bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors">
                    Create Carousel
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 group cursor-pointer">
                <div 
                  onClick={() => navigate("/create/simple-graphic")}
                  className="p-6"
                >
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-200 transition-colors">
                    <div className="w-6 h-6 border-2 border-purple-600 rounded"></div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Simple Graphic</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Create clean, minimalist graphics for quotes, announcements, and social media.
                  </p>
                  <div className="space-y-2 text-xs text-gray-500">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                      <span>Minimalist design</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                      <span>Quick creation</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                      <span>Social media ready</span>
                    </div>
                  </div>
                  <button className="w-full mt-4 bg-purple-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-purple-700 transition-colors">
                    Create Graphic
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Info className="w-5 h-5 text-blue-600" />
                Pro Tips for Better Content
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-blue-600">1</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800 mb-1">Use Consistent Branding</h4>
                    <p className="text-sm text-gray-600">Maintain your brand colors and fonts across all graphics for better recognition.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-blue-600">2</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800 mb-1">Keep It Simple</h4>
                    <p className="text-sm text-gray-600">Less is more. Focus on one key message per graphic for maximum impact.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-blue-600">3</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800 mb-1">Optimize for Mobile</h4>
                    <p className="text-sm text-gray-600">Most LinkedIn users view content on mobile, so ensure your graphics look great on small screens.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-blue-600">4</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800 mb-1">Test Different Formats</h4>
                    <p className="text-sm text-gray-600">Experiment with different graphic types to see what resonates best with your audience.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case "upgrade":
        return (
          <div>
            <h1 className="text-3xl font-bold mb-6">Upgrade Package</h1>
            
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 mb-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">Choose Your Perfect Plan</h2>
                  <p className="text-gray-600">Unlock more features and create unlimited content</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 mb-8 border-l-4 border-purple-500">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Crown className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">Current Plan: Pro</h3>
                    <p className="text-gray-600">You're currently on our most popular plan</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-purple-600">$30/month</div>
                  <div className="text-sm text-gray-500">Active subscription</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Basic</h3>
                  <div className="text-3xl font-bold text-gray-800 mb-1">$15</div>
                  <div className="text-gray-500">per month</div>
                </div>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    </div>
                    <span className="text-sm text-gray-700">10 templates/month</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    </div>
                    <span className="text-sm text-gray-700">Basic support</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    </div>
                    <span className="text-sm text-gray-700">Standard exports</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-gray-100 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                    </div>
                    <span className="text-sm text-gray-400">Priority support</span>
                  </div>
                </div>
                <button className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors">
                  Current Plan
                </button>
              </div>

              <div className="bg-white rounded-lg shadow-lg border-2 border-purple-500 p-6 relative">
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="bg-purple-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                </div>
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Pro</h3>
                  <div className="text-3xl font-bold text-purple-600 mb-1">$30</div>
                  <div className="text-gray-500">per month</div>
                </div>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    </div>
                    <span className="text-sm text-gray-700">Unlimited templates</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    </div>
                    <span className="text-sm text-gray-700">Priority support</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    </div>
                    <span className="text-sm text-gray-700">Advanced export options</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    </div>
                    <span className="text-sm text-gray-700">Custom branding</span>
                  </div>
                </div>
                <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-purple-700 transition-colors">
                  Current Plan
                </button>
              </div>

              <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Enterprise</h3>
                  <div className="text-3xl font-bold text-gray-800 mb-1">$60</div>
                  <div className="text-gray-500">per month</div>
                </div>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    </div>
                    <span className="text-sm text-gray-700">Everything in Pro</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    </div>
                    <span className="text-sm text-gray-700">Team collaboration</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    </div>
                    <span className="text-sm text-gray-700">Custom branding</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    </div>
                    <span className="text-sm text-gray-700">Dedicated support</span>
                  </div>
                </div>
                <button className="w-full bg-gray-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-gray-700 transition-colors">
                  Upgrade to Enterprise
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-purple-600" />
                Plan Comparison
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 font-medium">Feature</th>
                      <th className="text-center py-3 font-medium">Basic</th>
                      <th className="text-center py-3 font-medium text-purple-600">Pro</th>
                      <th className="text-center py-3 font-medium">Enterprise</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="py-3">Templates per month</td>
                      <td className="text-center py-3">10</td>
                      <td className="text-center py-3 text-purple-600 font-medium">Unlimited</td>
                      <td className="text-center py-3">Unlimited</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-3">Support</td>
                      <td className="text-center py-3">Basic</td>
                      <td className="text-center py-3 text-purple-600 font-medium">Priority</td>
                      <td className="text-center py-3">Dedicated</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-3">Export quality</td>
                      <td className="text-center py-3">Standard</td>
                      <td className="text-center py-3 text-purple-600 font-medium">High</td>
                      <td className="text-center py-3">Premium</td>
                    </tr>
                    <tr>
                      <td className="py-3">Team features</td>
                      <td className="text-center py-3">-</td>
                      <td className="text-center py-3">-</td>
                      <td className="text-center py-3">✓</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case "about":
        return (
          <div>
            <h1 className="text-3xl font-bold mb-6">About Li Pro</h1>
            
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-8 mb-8">
              <div className="flex items-center gap-6 mb-6">
                <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center">
                  <div className="text-white text-2xl font-bold">LP</div>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">The Ultimate Infographic Creator</h2>
                  <p className="text-lg text-gray-600">Designed specifically for LinkedIn creators to boost engagement and grow their audience.</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <div className="w-5 h-5 bg-green-600 rounded-full"></div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">Our Mission</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  To empower LinkedIn creators with powerful tools to create engaging visual content that drives engagement, 
                  builds authority, and accelerates professional growth. We believe every creator deserves access to 
                  professional-grade design tools.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <div className="w-5 h-5 bg-purple-600 rounded-full"></div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">Our Vision</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  To become the go-to platform for professional content creation, where creators can easily transform 
                  their ideas into stunning visuals that captivate audiences and drive meaningful conversations on LinkedIn.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-6 flex items-center gap-2">
                <Star className="w-5 h-5 text-blue-600" />
                Why Choose Li Pro?
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <BarChart3 className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800 mb-1">Professional Templates</h4>
                    <p className="text-sm text-gray-600">Curated templates designed specifically for LinkedIn's professional audience.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Zap className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800 mb-1">Lightning Fast</h4>
                    <p className="text-sm text-gray-600">Create stunning graphics in minutes, not hours. No design experience needed.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Crown className="w-4 h-4 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800 mb-1">High-Quality Exports</h4>
                    <p className="text-sm text-gray-600">Export in multiple formats with professional quality for all platforms.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <div className="w-4 h-4 bg-orange-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800 mb-1">LinkedIn Optimized</h4>
                    <p className="text-sm text-gray-600">Perfect dimensions and formats specifically optimized for LinkedIn engagement.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <div className="w-4 h-4 bg-red-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800 mb-1">Easy Customization</h4>
                    <p className="text-sm text-gray-600">Intuitive drag-and-drop interface with powerful customization options.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <div className="w-4 h-4 bg-indigo-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800 mb-1">24/7 Support</h4>
                    <p className="text-sm text-gray-600">Get help whenever you need it with our responsive support team.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Section */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-6 text-center">Our Impact</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">10K+</div>
                  <div className="text-gray-600">Happy Creators</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">50K+</div>
                  <div className="text-gray-600">Graphics Created</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">99%</div>
                  <div className="text-gray-600">Satisfaction Rate</div>
                </div>
              </div>
            </div>
          </div>
        );

      case "contact":
        return (
          <div>
            <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
            
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-6 mb-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">Get in Touch</h2>
                  <p className="text-gray-600">We're here to help you succeed with your content creation</p>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Mail className="w-4 h-4 text-blue-600" />
                  </div>
                  Contact Information
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                      <Mail className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-800">Email</div>
                      <div className="text-gray-600">dua@thevisly.com </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                      <div className="w-4 h-4 bg-purple-600 rounded-full"></div>
                    </div>
                    <div>
                      <div className="font-medium text-gray-800">Response Time</div>
                      <div className="text-gray-600">Within 24 hours</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                      <div className="w-4 h-4 bg-orange-600 rounded-full"></div>
                    </div>
                    <div>
                      <div className="font-medium text-gray-800">Priority Support</div>
                      <div className="text-gray-600">Available for Pro users</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <div className="w-4 h-4 bg-green-600 rounded-full"></div>
                  </div>
                  Support Hours
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <div className="w-4 h-4 bg-blue-600 rounded-full"></div>
                    </div>
                    <div>
                      <div className="font-medium text-gray-800">Monday - Friday</div>
                      <div className="text-gray-600">9:00 AM - 6:00 PM EST</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                      <div className="w-4 h-4 bg-purple-600 rounded-full"></div>
                    </div>
                    <div>
                      <div className="font-medium text-gray-800">Saturday</div>
                      <div className="text-gray-600">10:00 AM - 4:00 PM EST</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                      <div className="w-4 h-4 bg-red-600 rounded-full"></div>
                    </div>
                    <div>
                      <div className="font-medium text-gray-800">Sunday</div>
                      <div className="text-gray-600">Closed</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ Section */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-6 flex items-center gap-2">
                <Info className="w-5 h-5 text-blue-600" />
                Frequently Asked Questions
              </h3>
              <div className="space-y-4">
                <div className="border-b border-gray-100 pb-4">
                  <h4 className="font-medium text-gray-800 mb-2">How do I get started with Li Pro?</h4>
                  <p className="text-sm text-gray-600">Simply sign up for an account and choose a plan that fits your needs. You can start creating immediately!</p>
                </div>
                <div className="border-b border-gray-100 pb-4">
                  <h4 className="font-medium text-gray-800 mb-2">Can I cancel my subscription anytime?</h4>
                  <p className="text-sm text-gray-600">Yes, you can cancel your subscription at any time. You'll continue to have access until the end of your billing period.</p>
                </div>
                <div className="border-b border-gray-100 pb-4">
                  <h4 className="font-medium text-gray-800 mb-2">What file formats do you support?</h4>
                  <p className="text-sm text-gray-600">We support PNG, JPG, and PDF exports. Pro users can also export in high-resolution formats.</p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-800 mb-2">Do you offer refunds?</h4>
                  <p className="text-sm text-gray-600">We offer a 30-day money-back guarantee. If you're not satisfied, contact our support team.</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Send us a Message</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <textarea 
                placeholder="Your Message" 
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4"
              ></textarea>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Send Message
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <main className="flex-1 flex flex-row">
        {/* Sidebar */}
        <aside className={cn(
          "bg-white border-r shadow-md transition-all duration-300 flex flex-col",
          sidebarCollapsed ? "w-16" : "w-64"
        )}>
          {/* Header with Toggle Button */}
          <div className="p-4 border-b">
            <div className="flex items-center justify-between">
              {!sidebarCollapsed && (
                <div className="font-bold text-xl">Dashboard</div>
              )}
              <button
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Menu className={sidebarCollapsed ? "w-8 h-8" : "w-5 h-5"} />
              </button>
            </div>
          </div>
          
          {/* User Info */}
          {!sidebarCollapsed && (
            <div className="bg-blue-50 rounded-lg p-4 m-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <User size={16} className="text-white" />
                </div>
                <div>
                  <div className="font-semibold text-sm">{user?.name || user?.email}</div>
                  <div className="text-xs text-gray-600">{user?.email}</div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <nav className="flex flex-col gap-2 p-4">
            {sidebarLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleSidebarClick(link.name.toLowerCase())}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors",
                  currentView === link.name.toLowerCase()
                    ? "bg-blue-100 text-blue-800 font-semibold"
                    : "text-gray-700 hover:bg-gray-100"
                )}
                title={sidebarCollapsed ? link.name : ""}
              >
                {sidebarCollapsed ? link.collapsedIcon : link.icon}
                {!sidebarCollapsed && link.name}
              </button>
            ))}
          </nav>

          {/* Logout Button */}
          <div className="mt-auto p-4 border-t">
            <button
              onClick={handleLogout}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors w-full text-left",
                sidebarCollapsed && "justify-center"
              )}
              title={sidebarCollapsed ? "Logout" : ""}
            >
              <LogOut className={sidebarCollapsed ? "w-8 h-8" : "w-5 h-5"} />
              {!sidebarCollapsed && "Logout"}
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <section className="flex-1 p-10">
          {renderContent()}
        </section>
      </main>
      <FooterPage />
    </div>
  );
} 